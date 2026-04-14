/**
 * Arc Payment Utility
 * Mock implementation for Arc blockchain payment integration
 * 
 * This module provides a mock payment system that mirrors the structure
 * needed for real Arc Commerce SDK integration.
 */

const MOCK_DELAY = 2000;
const MOCK_SUCCESS_RATE = 0.95;

function generateMockTxHash() {
  const chars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

function simulateNetworkDelay() {
  return new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));
}

export async function sendPayment({ from, to, amount, token = 'USDC' }) {
  if (!from || !to || !amount) {
    throw new Error('Missing required payment parameters');
  }

  if (amount <= 0) {
    throw new Error('Amount must be greater than 0');
  }

  if (amount > 1000000) {
    throw new Error('Amount exceeds maximum limit');
  }

  await simulateNetworkDelay();

  const shouldSucceed = Math.random() < MOCK_SUCCESS_RATE;

  if (!shouldSucceed) {
    throw new Error('Transaction failed: Network congestion');
  }

  const txHash = generateMockTxHash();

  return {
    success: true,
    hash: txHash,
    from,
    to,
    amount,
    token,
    status: 'confirmed',
    confirmations: 1,
    timestamp: Date.now(),
    explorerUrl: `https://arcscan.io/tx/${txHash}`,
  };
}

export async function getBalance(address) {
  if (!address) {
    throw new Error('Address is required');
  }

  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    address,
    balances: {
      USDC: 1000,
      ARC: 250,
    },
  };
}

export async function estimateGas({ from, to, amount }) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    gasLimit: 21000,
    gasPrice: '0.000001',
    estimatedFee: '0.021',
    token: 'ARC',
  };
}

export const PAYMENT_STATUS = {
  IDLE: 'idle',
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
};

export const PAYMENT_ERRORS = {
  INVALID_ADDRESS: 'Invalid wallet address',
  INSUFFICIENT_BALANCE: 'Insufficient balance',
  NETWORK_ERROR: 'Network connection failed',
  USER_REJECTED: 'Transaction rejected by user',
  TIMEOUT: 'Transaction timed out',
};
