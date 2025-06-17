// MetaNode Wallet SDK
// 主入口文件 - 导出所有公共 API

// 核心组件
export { default as ConnectButton } from './components/ConnectButton';

// Provider
export { WalletProvider, useWallet } from './providers/WalletProvider';

// 连接器
export { metaMaskWallet } from './connectors/metamask';
export { coinbaseWallet } from './connectors/coinbase';
export { walletConnectWallet } from './connectors/walletconnect';

// 类型定义
export type {
  Chain,
  Wallet,
  WalletProviderProps,
  ConnectButtonProps,
  ConnectButtonCustomProps,
  ConnectButtonRenderProps,
  WalletContextValue,
  WalletState,
  Theme,
  WalletModalProps
} from './types';

// 工具函数
export {
  truncateAddress,
  formatEther,
  getNetworkName,
  getStorageItem,
  setStorageItem,
  isMetaMaskInstalled,
  isMobileBrowser
} from './utils';

// 图标
export * from './icons';

// SDK 版本信息
export const VERSION = '1.0.0';
export const SDK_NAME = 'MetaNode Wallet SDK'; 