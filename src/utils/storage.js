/**
 * Storage Utility
 * Handles localStorage operations for payment history and wallet state
 */

const STORAGE_KEYS = {
  PAYMENT_HISTORY: 'arcpay_history',
  WALLET_ADDRESS: 'arcpay_wallet',
  THEME: 'arcpay_theme',
};

export function getPaymentHistory() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PAYMENT_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get payment history:', error);
    return [];
  }
}

export function savePayment(payment) {
  try {
    const history = getPaymentHistory();
    const newPayment = {
      id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...payment,
      timestamp: Date.now(),
    };
    
    history.unshift(newPayment);
    
    if (history.length > 100) {
      history.pop();
    }
    
    localStorage.setItem(STORAGE_KEYS.PAYMENT_HISTORY, JSON.stringify(history));
    
    return newPayment;
  } catch (error) {
    console.error('Failed to save payment:', error);
    throw error;
  }
}

export function updatePaymentStatus(id, status, txHash = null) {
  try {
    const history = getPaymentHistory();
    const index = history.findIndex(p => p.id === id);
    
    if (index !== -1) {
      history[index].status = status;
      if (txHash) {
        history[index].txHash = txHash;
      }
      localStorage.setItem(STORAGE_KEYS.PAYMENT_HISTORY, JSON.stringify(history));
    }
    
    return history[index];
  } catch (error) {
    console.error('Failed to update payment status:', error);
    throw error;
  }
}

export function clearPaymentHistory() {
  try {
    localStorage.removeItem(STORAGE_KEYS.PAYMENT_HISTORY);
    return true;
  } catch (error) {
    console.error('Failed to clear payment history:', error);
    return false;
  }
}

export function getWalletAddress() {
  try {
    return localStorage.getItem(STORAGE_KEYS.WALLET_ADDRESS);
  } catch (error) {
    console.error('Failed to get wallet address:', error);
    return null;
  }
}

export function setWalletAddress(address) {
  try {
    if (address) {
      localStorage.setItem(STORAGE_KEYS.WALLET_ADDRESS, address);
    } else {
      localStorage.removeItem(STORAGE_KEYS.WALLET_ADDRESS);
    }
    return true;
  } catch (error) {
    console.error('Failed to set wallet address:', error);
    return false;
  }
}
