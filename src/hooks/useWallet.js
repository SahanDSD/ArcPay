import { useState, useEffect, useCallback } from 'react';
import { getWalletAddress, setWalletAddress } from '../utils/storage';
import { getBalance } from '../utils/arcPayment';

const MOCK_WALLET_ADDRESS = 'arc1mockwalletaddress12345678901234567890';

export function useWallet() {
  const [walletAddress, setWalletState] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedAddress = getWalletAddress();
    if (savedAddress) {
      setWalletState(savedAddress);
      setIsConnected(true);
      fetchBalance(savedAddress);
    }
  }, []);

  const fetchBalance = async (address) => {
    try {
      const balanceData = await getBalance(address);
      setBalance(balanceData.balances);
    } catch (err) {
      console.error('Failed to fetch balance:', err);
    }
  };

  const connect = useCallback(async () => {
    setIsConnecting(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setWalletState(MOCK_WALLET_ADDRESS);
      setWalletAddress(MOCK_WALLET_ADDRESS);
      setIsConnected(true);
      
      await fetchBalance(MOCK_WALLET_ADDRESS);
    } catch (err) {
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setWalletState(null);
    setWalletAddress(null);
    setIsConnected(false);
    setBalance(null);
  }, []);

  return {
    walletAddress,
    isConnected,
    isConnecting,
    balance,
    error,
    connect,
    disconnect,
  };
}
