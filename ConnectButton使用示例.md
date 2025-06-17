# ConnectButton 组件使用示例

## 📋 基础使用

### 1. 默认配置（开箱即用）
```tsx
import ConnectButton from './wallet-sdk/components/ConnectButton';

function App() {
  return (
    <div>
      <ConnectButton />
    </div>
  );
}
```

### 2. 基础配置
```tsx
<ConnectButton 
  label="连接钱包"
  size="lg"
  showBalance={true}
  chainStatus="name"
  accountStatus="full"
/>
```

### 3. 紧凑模式
```tsx
<ConnectButton 
  size="sm"
  showBalance={false}
  chainStatus="icon"
  accountStatus="address"
  className="shadow-md"
/>
```

---

## 🎛️ 事件回调使用

### 1. 监听钱包事件
```tsx
function WalletIntegration() {
  const handleConnect = (address: string, chainId: number) => {
    console.log(`用户连接: ${address} 在链 ${chainId}`);
    // 发送连接事件到分析服务
    analytics.track('wallet_connected', { address, chainId });
  };

  const handleDisconnect = () => {
    console.log('用户断开连接');
    // 清理用户数据
    clearUserData();
  };

  const handleChainSwitch = (fromChainId: number, toChainId: number) => {
    console.log(`链切换: ${fromChainId} → ${toChainId}`);
    // 更新应用状态
    updateNetworkDependentData(toChainId);
  };

  const handleBalanceChange = (balance: string) => {
    console.log(`余额更新: ${balance}`);
    // 更新余额显示或触发相关逻辑
  };

  return (
    <ConnectButton 
      onConnect={handleConnect}
      onDisconnect={handleDisconnect}
      onChainSwitch={handleChainSwitch}
      onBalanceChange={handleBalanceChange}
    />
  );
}
```

---

## 🎨 Custom 组件深度定制

### 1. 基础自定义渲染
```tsx
function CustomWalletButton() {
  return (
    <ConnectButton.Custom>
      {({ isConnected, address, connect, disconnect }) => {
        if (!isConnected) {
          return (
            <button 
              onClick={connect}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              🚀 Connect Your Wallet
            </button>
          );
        }

        return (
          <div className="flex items-center bg-white rounded-full shadow-lg p-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
              {address?.slice(2, 4).toUpperCase()}
            </div>
            <span className="mx-3 font-mono text-sm">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </span>
            <button 
              onClick={disconnect}
              className="bg-red-100 hover:bg-red-200 text-red-600 p-2 rounded-full transition-colors"
            >
              ❌
            </button>
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
```

### 2. 高级自定义 - 游戏化界面
```tsx
function GameStyleWallet() {
  return (
    <ConnectButton.Custom>
      {({
        isConnected,
        isConnecting,
        address,
        balance,
        currentChain,
        chains,
        connect,
        disconnect,
        switchChain,
        isDropdownOpen,
        setIsDropdownOpen,
        error
      }) => {
        if (!isConnected) {
          return (
            <div className="relative">
              <button 
                onClick={connect}
                disabled={isConnecting}
                className="group relative bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-white font-bold px-8 py-4 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50"
              >
                {isConnecting ? (
                  <div className="flex items-center">
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                    连接中...
                  </div>
                ) : (
                  <>
                    <span className="text-2xl mr-2">🎮</span>
                    进入游戏
                  </>
                )}
                
                {/* 光效动画 */}
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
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
          <div className="flex items-center bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-3 shadow-2xl">
            {/* 玩家头像 */}
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                🏆
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
            </div>

            {/* 玩家信息 */}
            <div className="ml-3 flex-1">
              <div className="text-white font-bold text-sm">
                Player {address?.slice(2, 6).toUpperCase()}
              </div>
              <div className="text-blue-100 text-xs font-mono">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </div>
              {balance && (
                <div className="text-yellow-300 text-xs font-bold">
                  💰 {balance}
                </div>
              )}
            </div>

            {/* 网络选择器 */}
            {currentChain && (
              <div className="relative mr-3">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  🌐 {currentChain.name}
                </button>
                
                {isDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setIsDropdownOpen(false)}
                    />
                    <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 min-w-[150px] z-20">
                      {chains.map((chain) => (
                        <button
                          key={chain.id}
                          onClick={() => {
                            switchChain(chain.id);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                            chain.id === currentChain.id ? 'bg-blue-50 text-blue-600 font-bold' : 'text-gray-700'
                          }`}
                        >
                          {chain.name}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* 退出按钮 */}
            <button
              onClick={disconnect}
              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors duration-200 shadow-lg"
              title="退出游戏"
            >
              🚪
            </button>
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
```

### 3. 极简模式
```tsx
function MinimalWallet() {
  return (
    <ConnectButton.Custom>
      {({ isConnected, address, connect, disconnect }) => (
        <button
          onClick={isConnected ? disconnect : connect}
          className="bg-black text-white px-4 py-2 rounded font-mono text-sm hover:bg-gray-800 transition-colors"
        >
          {isConnected ? address?.slice(0, 8) + '...' : 'Connect'}
        </button>
      )}
    </ConnectButton.Custom>
  );
}
```

### 4. 仪表板风格
```tsx
function DashboardWallet() {
  return (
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
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                连接钱包
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                连接您的钱包以访问所有功能
              </p>
              <button
                onClick={connect}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition-colors"
              >
                连接钱包
              </button>
              {error && (
                <p className="text-red-500 text-sm mt-2">
                  {error.message}
                </p>
              )}
            </div>
          );
        }

        return (
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                钱包已连接
              </h3>
              <div className="flex items-center text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                <span className="text-sm font-medium">在线</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-500">地址</label>
                <div className="font-mono text-sm text-gray-800 bg-gray-50 p-2 rounded">
                  {address}
                </div>
              </div>
              
              {balance && (
                <div>
                  <label className="text-sm text-gray-500">余额</label>
                  <div className="text-lg font-semibold text-gray-800">
                    {balance}
                  </div>
                </div>
              )}
              
              {currentChain && (
                <div>
                  <label className="text-sm text-gray-500">网络</label>
                  <div className="text-sm text-gray-800 font-medium">
                    {currentChain.name}
                  </div>
                </div>
              )}
            </div>
            
            <button
              onClick={disconnect}
              className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-colors"
            >
              断开连接
            </button>
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
```

---

## 🎯 实际项目集成示例

### 1. 电商DApp
```tsx
function EcommercePage() {
  const [userProfile, setUserProfile] = useState(null);

  const handleWalletConnect = (address: string, chainId: number) => {
    // 加载用户购物历史
    loadUserProfile(address);
    
    // 检查支持的支付网络
    if (chainId !== 1 && chainId !== 137) {
      toast.warning('请切换到以太坊主网或Polygon网络进行购买');
    }
  };

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow">
      <div className="text-2xl font-bold">Web3 商城</div>
      
      <ConnectButton 
        label="连接钱包购买"
        size="lg"
        onConnect={handleWalletConnect}
        onChainSwitch={(from, to) => {
          console.log(`网络切换: ${from} → ${to}`);
          updatePaymentMethods(to);
        }}
        className="shadow-lg"
      />
    </header>
  );
}
```

### 2. DeFi协议
```tsx
function DefiProtocol() {
  return (
    <div className="max-w-md mx-auto mt-8">
      <ConnectButton.Custom>
        {({
          isConnected,
          address,
          balance,
          currentChain,
          connect,
          disconnect,
          switchChain,
          chains
        }) => {
          if (!isConnected) {
            return (
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white text-center">
                <h2 className="text-2xl font-bold mb-4">开始挖矿</h2>
                <p className="mb-6 opacity-90">连接钱包开始赚取收益</p>
                <button
                  onClick={connect}
                  className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  连接钱包
                </button>
              </div>
            );
          }

          // 检查是否在支持的网络
          const supportedChains = [1, 137, 56]; // ETH, Polygon, BSC
          const isSupported = currentChain && supportedChains.includes(currentChain.id);

          return (
            <div className="bg-white rounded-2xl p-6 shadow-xl border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">我的钱包</h2>
                <button
                  onClick={disconnect}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  断开
                </button>
              </div>

              {!isSupported && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                  <p className="text-yellow-800 text-sm">
                    ⚠️ 当前网络不支持，请切换到支持的网络
                  </p>
                  <div className="mt-2 space-x-2">
                    {chains.filter(c => supportedChains.includes(c.id)).map(chain => (
                      <button
                        key={chain.id}
                        onClick={() => switchChain(chain.id)}
                        className="bg-yellow-200 hover:bg-yellow-300 text-yellow-800 px-3 py-1 rounded text-sm font-medium transition-colors"
                      >
                        {chain.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-500">钱包地址</label>
                  <div className="font-mono text-sm bg-gray-50 p-3 rounded-lg">
                    {address}
                  </div>
                </div>

                {balance && (
                  <div>
                    <label className="text-sm text-gray-500">余额</label>
                    <div className="text-2xl font-bold text-green-600">
                      {balance}
                    </div>
                  </div>
                )}

                {isSupported && (
                  <button className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-3 rounded-xl hover:shadow-lg transition-all">
                    开始挖矿
                  </button>
                )}
              </div>
            </div>
          );
        }}
      </ConnectButton.Custom>
    </div>
  );
}
```

---

## 📱 移动端适配

```tsx
function MobileOptimizedWallet() {
  return (
    <ConnectButton.Custom className="w-full">
      {({ isConnected, address, connect, disconnect }) => {
        if (!isConnected) {
          return (
            <button
              onClick={connect}
              className="w-full bg-blue-500 text-white font-bold py-4 px-6 rounded-2xl text-lg shadow-lg active:scale-95 transition-transform"
            >
              📱 连接移动钱包
            </button>
          );
        }

        return (
          <div className="w-full bg-white rounded-2xl shadow-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {address?.slice(2, 4).toUpperCase()}
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-gray-800">已连接</div>
                  <div className="text-sm text-gray-500 font-mono">
                    {address?.slice(0, 8)}...{address?.slice(-6)}
                  </div>
                </div>
              </div>
              <button
                onClick={disconnect}
                className="bg-red-100 text-red-600 p-2 rounded-full active:scale-95 transition-transform"
              >
                ❌
              </button>
            </div>
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
```

---

## 💡 开发建议

### ✅ 最佳实践
1. **渐进增强**: 从简单配置开始，根据需要添加功能
2. **用户反馈**: 充分利用事件回调提供用户反馈
3. **错误处理**: 优雅处理网络切换和连接失败
4. **无障碍性**: 为按钮添加适当的aria-label和键盘支持

### ⚠️ 避免的陷阱
1. **过度自定义**: Custom组件虽然强大，但要保持一致的用户体验
2. **状态不同步**: 确保自定义UI与钱包状态保持同步
3. **性能问题**: 避免在render函数中进行复杂计算
4. **移动端兼容**: 测试在不同设备和钱包应用中的表现 