import { Wallet } from '../types';
import { ethers } from 'ethers';

const connectCoinbaseWallet = async (): Promise<any> => {
  try {
    // Check if Coinbase Wallet extension is installed
    // This is a simplified check - in a real implementation,
    // you would use Coinbase Wallet SDK
    if (typeof window.ethereum !== 'undefined' && 
        window.ethereum.isCoinbaseWallet === true) {
      
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const { chainId } = await provider.getNetwork();

      // Set up event listeners
      window.ethereum.on('accountsChanged', (newAccounts: string[]) => {
        if (newAccounts.length === 0) {
          window.dispatchEvent(new CustomEvent('wallet_disconnected'));
        } else {
          window.dispatchEvent(
            new CustomEvent('wallet_accountsChanged', {
              detail: { accounts: newAccounts },
            })
          );
        }
      });

      window.ethereum.on('chainChanged', (chainIdHex: string) => {
        const newChainId = parseInt(chainIdHex, 16);
        window.dispatchEvent(
          new CustomEvent('wallet_chainChanged', {
            detail: { chainId: newChainId },
          })
        );
      });

      return {
        provider,
        signer,
        address,
        chainId,
      };
    } else {
      // In a full implementation, you would use Coinbase Wallet SDK
      throw new Error('Coinbase Wallet is not installed');
    }
  } catch (error) {
    console.error('Coinbase Wallet connection error:', error);
    throw error;
  }
};

export const coinbaseWallet: Wallet = {
  id: 'coinbase',
  name: 'Coinbase Wallet',
  icon: () => null, // This will be replaced with the actual icon component
  connector: connectCoinbaseWallet,
  description: 'Connect to Coinbase Wallet',
  downloadUrl: 'https://www.coinbase.com/wallet',
};

export default coinbaseWallet;