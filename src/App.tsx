import React, { useState, useEffect } from 'react';
import { WalletProvider } from './wallet-sdk/providers/WalletProvider';
import ConnectButton from './wallet-sdk/components/ConnectButton';
import { metaMaskWallet } from './wallet-sdk/connectors/metamask';
import { coinbaseWallet } from './wallet-sdk/connectors/coinbase';
import { walletConnectWallet } from './wallet-sdk/connectors/walletconnect';
import hljs from 'highlight.js';
import 'highlight.js/styles/github-dark.css'; // 使用暗色主题

// 代码高亮样式 - 使用 highlight.js
const highlightCode = (code: string, language: string = 'jsx') => {
  try {
    // 语言映射：将 JSX/TSX 映射到 JavaScript/TypeScript
    const languageMap: { [key: string]: string } = {
      'jsx': 'javascript',
      'tsx': 'typescript',
      'ts': 'typescript',
      'js': 'javascript'
    };
    
    const hlLanguage = languageMap[language] || language;
    
    // 使用 highlight.js 进行语法高亮
    const result = hljs.highlight(code, { language: hlLanguage });
    return result.value;
  } catch (error) {
    console.error('代码高亮失败:', error);
    // 降级到自动检测语言
    return hljs.highlightAuto(code).value;
  }
};

// Define supported chains
const chains = [
  {
    id: 1,
    name: 'Ethereum',
    rpcUrl: 'https://eth-mainnet.g.alchemy.com/v2/your-api-key',
    currency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    blockExplorer: {
      name: 'Etherscan',
      url: 'https://etherscan.io',
    },
  },
  {
    id: 11155111,
    name: 'Sepolia',
    rpcUrl: 'https://sepolia.infura.io/v3/d8ed0bd1de8242d998a1405b6932ab33',
    currency: {
      name: 'Sepolia Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    blockExplorer: {
      name: 'Etherscan',
      url: 'https://sepolia.etherscan.io',
    },
  },
];

// Define supported wallets
const wallets = [metaMaskWallet, coinbaseWallet, walletConnectWallet];

// 代码示例数据
const codeExamples = {
  default: `<ConnectButton />`,
  
  configured: `<ConnectButton 
  label="连接钱包"
  size="lg"
  showBalance={true}
  chainStatus="full"
  accountStatus="full"
  onConnect={handleConnect}
/>`,

  compact: `<ConnectButton 
  size="sm"
  chainStatus="icon"
  accountStatus="address"
  showBalance={false}
  className="shadow-md"
/>`,

  gameStyle: `<ConnectButton.Custom>
  {({ isConnected, address, connect, disconnect, balance }) => {
    if (!isConnected) {
      return (
        <button onClick={connect} className="game-button">
          🎮 进入游戏
        </button>
      );
    }
    
    return (
      <div className="game-wallet">
        <div className="player-info">
          Player {address?.slice(2, 6).toUpperCase()}
        </div>
        {balance && <div>💰 {balance}</div>}
        <button onClick={disconnect}>🚪</button>
      </div>
    );
  }}
</ConnectButton.Custom>`,

  dashboard: `<ConnectButton.Custom>
  {({ isConnected, address, balance, connect, disconnect }) => {
    if (!isConnected) {
      return (
        <div className="dashboard-card">
          <h3>连接钱包</h3>
          <button onClick={connect}>连接钱包</button>
        </div>
      );
    }
    
    return (
      <div className="dashboard-connected">
        <h4>钱包已连接</h4>
        <div>地址: {address}</div>
        {balance && <div>余额: {balance}</div>}
        <button onClick={disconnect}>断开连接</button>
      </div>
    );
  }}
</ConnectButton.Custom>`
};

// 代码展示组件
function CodeBlock({ title, code, language = 'jsx' }: { title: string; code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      // 确保复制的是原始代码，而不是经过高亮处理的代码
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('复制失败:', err);
      // 降级方案：使用传统的复制方法
      const textArea = document.createElement('textarea');
      textArea.value = code;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackErr) {
        console.error('降级复制也失败:', fallbackErr);
      }
      document.body.removeChild(textArea);
    }
  };

  const highlightedCode = highlightCode(code, language);

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
      <div className="flex items-center justify-between bg-gray-800 px-4 py-2 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <h4 className="text-sm font-medium text-gray-200 ml-2">{title}</h4>
          <span className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded uppercase">{language}</span>
        </div>
        <button
          onClick={copyToClipboard}
          className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded transition-all duration-200 hover:scale-105 flex items-center gap-1"
        >
          {copied ? (
            <>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              已复制!
            </>
          ) : (
            <>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
              </svg>
              复制
            </>
          )}
        </button>
      </div>
      <div className="bg-gray-900">
        <pre className="p-4 text-sm overflow-x-auto leading-relaxed hljs">
          <code 
            className={`hljs language-${language}`}
            dangerouslySetInnerHTML={{ __html: highlightedCode }}
          />
        </pre>
      </div>
    </div>
  );
}

function App() {
  // 事件处理函数
  const handleConnect = (address: string, chainId: number) => {
    console.log(`钱包已连接: ${address} 在链 ${chainId}`);
  };

  const handleDisconnect = () => {
    console.log('钱包已断开连接');
  };

  const handleChainSwitch = (fromChainId: number, toChainId: number) => {
    console.log(`网络切换: ${fromChainId} → ${toChainId}`);
  };

  const handleBalanceChange = (balance: string) => {
    console.log(`余额更新: ${balance}`);
  };

  return (
    <WalletProvider chains={chains} wallets={wallets}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* 标题区域 */}
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              MetaNode Wallet SDK
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              A simple, lightweight alternative to RainbowKit with powerful customization options
            </p>
          </div>

          {/* 标准组件展示 */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center">
              标准组件展示
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* 默认样式 */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg min-w-0">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  默认样式
                </h3>
                <div className="mb-4 min-w-0 overflow-hidden">
                  <ConnectButton 
                    onConnect={handleConnect}
                    onDisconnect={handleDisconnect}
                    onChainSwitch={handleChainSwitch}
                    onBalanceChange={handleBalanceChange}
                  />
                </div>
                <CodeBlock title="默认用法" code={codeExamples.default} language="jsx" />
              </div>

              {/* 大尺寸 + 完整信息 */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg min-w-0">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  大尺寸完整版
                </h3>
                <div className="mb-4 min-w-0 overflow-hidden">
                  <ConnectButton
                    label="连接钱包"
                    size="lg"
                    chainStatus="full"
                    accountStatus="full"
                    showBalance={true}
                    onConnect={handleConnect}
                  />
                </div>
                <CodeBlock title="完整配置" code={codeExamples.configured} language="jsx" />
              </div>

              {/* 紧凑模式 */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg min-w-0">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  紧凑模式
                </h3>
                <div className="mb-4 min-w-0 overflow-hidden">
                  <ConnectButton
                    size="sm"
                    chainStatus="icon"
                    accountStatus="address"
                    showBalance={false}
                    className="shadow-md"
                  />
                </div>
                <CodeBlock title="紧凑配置" code={codeExamples.compact} language="jsx" />
              </div>
            </div>
          </div>

          {/* Custom组件展示 */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center">
              Custom 组件展示
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 游戏风格 */}
              <div className="space-y-4 min-w-0">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg min-w-0">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                    游戏风格
                  </h3>
                  <div className="min-w-0 overflow-hidden">
                    <ConnectButton.Custom>
                      {({
                        isConnected,
                        isConnecting,
                        address,
                        balance,
                        currentChain,
                        connect,
                        disconnect,
                        error
                      }) => {
                        if (!isConnected) {
                          return (
                            <div className="relative">
                              <button 
                                onClick={connect}
                                disabled={isConnecting}
                                className="group relative bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white font-bold px-6 py-3 rounded-xl shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 w-full"
                              >
                                {isConnecting ? (
                                  <div className="flex items-center justify-center">
                                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                                    连接中...
                                  </div>
                                ) : (
                                  <>
                                    <span className="text-xl mr-2">🎮</span>
                                    进入游戏
                                  </>
                                )}
                              </button>
                              
                              {error && (
                                <div className="absolute top-full left-0 mt-2 bg-red-500 text-white px-3 py-2 rounded-lg text-sm shadow-lg">
                                  ⚠️ {error.message}
                                </div>
                              )}
                            </div>
                          );
                        }

                        return (
                          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center min-w-0 flex-1">
                                <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0">
                                  🏆
                                </div>
                                <div className="ml-3 min-w-0 flex-1">
                                  <div className="font-bold text-sm">
                                    Player {address?.slice(2, 6).toUpperCase()}
                                  </div>
                                  <div className="text-blue-100 text-xs font-mono truncate">
                                    {address?.slice(0, 8)}...{address?.slice(-4)}
                                  </div>
                                  {balance && (
                                    <div className="text-yellow-300 text-xs font-bold truncate">
                                      💰 {balance}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <button
                                onClick={disconnect}
                                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors duration-200 flex-shrink-0 ml-2"
                                title="退出游戏"
                              >
                                🚪
                              </button>
                            </div>
                          </div>
                        );
                      }}
                    </ConnectButton.Custom>
                  </div>
                  <CodeBlock title="游戏风格代码" code={codeExamples.gameStyle} language="jsx" />
                </div>
              </div>

              {/* 仪表板风格 */}
              <div className="space-y-4 min-w-0">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg min-w-0">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                    仪表板风格
                  </h3>
                  <div className="min-w-0 overflow-hidden">
                    <ConnectButton.Custom>
                      {({
                        isConnected,
                        address,
                        balance,
                        currentChain,
                        connect,
                        disconnect,
                        error
                      }) => {
                        if (!isConnected) {
                          return (
                            <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 border-l-4 border-blue-500">
                              <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                                连接钱包
                              </h4>
                              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                                连接您的钱包以访问所有功能
                              </p>
                              <button
                                onClick={connect}
                                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition-colors"
                              >
                                连接钱包
                              </button>
                              {error && (
                                <p className="text-red-500 text-sm mt-2 truncate">
                                  {error.message}
                                </p>
                              )}
                            </div>
                          );
                        }

                        return (
                          <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 border-l-4 border-green-500">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                                钱包已连接
                              </h4>
                              <div className="flex items-center text-green-600 flex-shrink-0">
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                                <span className="text-sm font-medium">在线</span>
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <div>
                                <label className="text-xs text-gray-500 dark:text-gray-400">地址</label>
                                <div className="font-mono text-sm text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-600 p-2 rounded break-all">
                                  {address}
                                </div>
                              </div>
                              
                              {balance && (
                                <div>
                                  <label className="text-xs text-gray-500 dark:text-gray-400">余额</label>
                                  <div className="text-lg font-semibold text-gray-800 dark:text-gray-200 truncate">
                                    {balance}
                                  </div>
                                </div>
                              )}
                              
                              {currentChain && (
                                <div>
                                  <label className="text-xs text-gray-500 dark:text-gray-400">网络</label>
                                  <div className="text-sm text-gray-800 dark:text-gray-200 font-medium">
                                    {currentChain.name}
                                  </div>
                                </div>
                              )}
                            </div>
                            
                            <button
                              onClick={disconnect}
                              className="w-full mt-4 bg-gray-100 hover:bg-gray-200 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-200 font-medium py-2 px-4 rounded transition-colors"
                            >
                              断开连接
                            </button>
                          </div>
                        );
                      }}
                    </ConnectButton.Custom>
                  </div>
                  <CodeBlock title="仪表板风格代码" code={codeExamples.dashboard} language="jsx" />
                </div>
              </div>

              {/* 极简风格 */}
              <div className="space-y-4 min-w-0">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg min-w-0">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                    极简风格
                  </h3>
                  <div className="min-w-0 overflow-hidden">
                    <ConnectButton.Custom>
                      {({ isConnected, address, connect, disconnect }) => (
                        <button
                          onClick={isConnected ? disconnect : connect}
                          className="bg-black text-white px-6 py-3 rounded font-mono text-sm hover:bg-gray-800 transition-colors w-full truncate"
                        >
                          {isConnected ? address?.slice(0, 8) + '...' + address?.slice(-4) : 'Connect'}
                        </button>
                      )}
                    </ConnectButton.Custom>
                  </div>
                  <CodeBlock 
                    title="极简风格代码" 
                    language="jsx"
                    code={`<ConnectButton.Custom>
  {({ isConnected, address, connect, disconnect }) => (
    <button onClick={isConnected ? disconnect : connect}>
      {isConnected ? address?.slice(0, 8) + '...' : 'Connect'}
    </button>
  )}
</ConnectButton.Custom>`} 
                  />
                </div>
              </div>

              {/* 彩色圆形风格 */}
              <div className="space-y-4 min-w-0">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg min-w-0">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                    彩色圆形风格
                  </h3>
                  <div className="min-w-0 overflow-hidden">
                    <ConnectButton.Custom>
                      {({ isConnected, address, connect, disconnect }) => {
                        if (!isConnected) {
                          return (
                            <button 
                              onClick={connect}
                              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 w-full"
                            >
                              🚀 Connect Your Wallet
                            </button>
                          );
                        }

                        return (
                          <div className="flex items-center bg-white dark:bg-gray-700 rounded-full shadow-lg p-2 min-w-0">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                              {address?.slice(2, 4).toUpperCase()}
                            </div>
                            <span className="mx-3 font-mono text-sm text-gray-800 dark:text-gray-200 truncate flex-1 min-w-0">
                              {address?.slice(0, 6)}...{address?.slice(-4)}
                            </span>
                            <button 
                              onClick={disconnect}
                              className="bg-red-100 hover:bg-red-200 text-red-600 p-2 rounded-full transition-colors flex-shrink-0"
                            >
                              ❌
                            </button>
                          </div>
                        );
                      }}
                    </ConnectButton.Custom>
                  </div>
                  <CodeBlock 
                    title="彩色圆形风格代码" 
                    language="jsx"
                    code={`<ConnectButton.Custom>
  {({ isConnected, address, connect, disconnect }) => {
    if (!isConnected) {
      return (
        <button onClick={connect} className="gradient-button">
          🚀 Connect Your Wallet
        </button>
      );
    }
    return (
      <div className="rounded-pill-wallet">
        <div className="avatar">
          {address?.slice(2, 4).toUpperCase()}
        </div>
        <span>{address?.slice(0, 6)}...{address?.slice(-4)}</span>
        <button onClick={disconnect}>❌</button>
      </div>
    );
  }}
</ConnectButton.Custom>`} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 使用说明 */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
              📖 使用说明
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600 dark:text-gray-300">
              <div>
                <h4 className="font-semibold text-gray-800 dark:text-white mb-2">标准组件特性:</h4>
                <ul className="space-y-1">
                  <li>• 多种尺寸配置 (sm, md, lg)</li>
                  <li>• 灵活的显示模式</li>
                  <li>• 事件回调支持</li>
                  <li>• 自动余额更新</li>
                  <li>• 网络切换功能</li>
                  <li>• 响应式设计</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Custom组件优势:</h4>
                <ul className="space-y-1">
                  <li>• 完全自定义UI</li>
                  <li>• Render Props模式</li>
                  <li>• 丰富的状态数据</li>
                  <li>• 操作方法完整暴露</li>
                  <li>• 无限制的创意空间</li>
                  <li>• 类型安全保障</li>
                </ul>
              </div>
            </div>
            
            {/* 快速开始 */}
            <div className="mt-6">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">🚀 快速开始:</h4>
              <CodeBlock 
                title="基础设置" 
                language="tsx"
                code={`import { WalletProvider } from './wallet-sdk/providers/WalletProvider';
import ConnectButton from './wallet-sdk/components/ConnectButton';
import { metaMaskWallet, coinbaseWallet } from './wallet-sdk/connectors';

const chains = [/* 您的链配置 */];
const wallets = [metaMaskWallet, coinbaseWallet];

function App() {
  return (
    <WalletProvider chains={chains} wallets={wallets}>
      <ConnectButton />
    </WalletProvider>
  );
}`} 
              />
            </div>
          </div>
        </div>
      </div>
    </WalletProvider>
  );
}

export default App;