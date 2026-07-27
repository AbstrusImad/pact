'use client';

import { useState, useEffect, useCallback } from 'react';

const BRADBURY_PARAMS = {
  chainId: '0x107D',
  chainName: 'GenLayer Bradbury Testnet',
  nativeCurrency: { name: 'GEN', symbol: 'GEN', decimals: 18 },
  rpcUrls: ['https://rpc-bradbury.genlayer.com'],
  blockExplorerUrls: ['https://explorer-bradbury.genlayer.com/'],
};

export interface WalletState {
  address: string | null;
  chainId: string | null;
  isConnected: boolean;
  isCorrectChain: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  switchChain: () => Promise<void>;
}

export function useWallet(): WalletState {
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<string | null>(null);

  const getProvider = () => {
    if (typeof window === 'undefined') return null;
    return (window as unknown as { ethereum?: { request: (args: { method: string; params?: unknown[] }) => Promise<unknown>; on: (event: string, cb: (...args: unknown[]) => void) => void; removeListener: (event: string, cb: (...args: unknown[]) => void) => void } }).ethereum ?? null;
  };

  const isCorrectChain = chainId === '0x107D' || chainId === '4221';

  useEffect(() => {
    const provider = getProvider();
    if (!provider) return;

    const handleAccounts = (accounts: unknown) => {
      const accs = accounts as string[];
      setAddress(accs[0] ?? null);
    };
    const handleChain = (id: unknown) => {
      setChainId(id as string);
    };

    provider.request({ method: 'eth_accounts' }).then((accs) => {
      const a = accs as string[];
      if (a.length > 0) setAddress(a[0]);
    }).catch(() => {});

    provider.request({ method: 'eth_chainId' }).then((id) => {
      setChainId(id as string);
    }).catch(() => {});

    provider.on('accountsChanged', handleAccounts);
    provider.on('chainChanged', handleChain);

    return () => {
      provider.removeListener('accountsChanged', handleAccounts);
      provider.removeListener('chainChanged', handleChain);
    };
  }, []);

  const connect = useCallback(async () => {
    const provider = getProvider();
    if (!provider) {
      alert('No wallet detected. Install MetaMask to connect.');
      return;
    }
    try {
      const accounts = await provider.request({ method: 'eth_requestAccounts' }) as string[];
      setAddress(accounts[0] ?? null);
      await provider.request({
        method: 'wallet_addEthereumChain',
        params: [BRADBURY_PARAMS],
      });
      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: BRADBURY_PARAMS.chainId }],
      });
    } catch (err) {
      console.error('Wallet connection failed:', err);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
  }, []);

  const switchChain = useCallback(async () => {
    const provider = getProvider();
    if (!provider) return;
    try {
      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: BRADBURY_PARAMS.chainId }],
      });
    } catch {
      await provider.request({
        method: 'wallet_addEthereumChain',
        params: [BRADBURY_PARAMS],
      });
    }
  }, []);

  return {
    address,
    chainId,
    isConnected: !!address,
    isCorrectChain,
    connect,
    disconnect,
    switchChain,
  };
}
