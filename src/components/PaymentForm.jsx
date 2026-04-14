import { useState } from 'react';
import { Store, Wallet, Copy, Check, Loader2 } from 'lucide-react';
import { truncateAddress } from '../utils/qrParser';

export function PaymentForm({ 
  shopName, 
  shopAddress, 
  onPay, 
  isProcessing,
  balance 
}) {
  const [amount, setAmount] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleAmountChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
      setError('');
    }
  };

  const handlePay = () => {
    const numAmount = parseFloat(amount);
    
    if (!numAmount || numAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (numAmount > 1000000) {
      setError('Amount exceeds maximum limit');
      return;
    }

    if (balance && numAmount > balance.USDC) {
      setError('Insufficient balance');
      return;
    }

    onPay(numAmount);
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(shopAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const isValidAmount = amount && parseFloat(amount) > 0;

  return (
    <div className="card space-y-6">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto">
          <Store className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold">{shopName}</h2>
      </div>

      <div 
        className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg cursor-pointer hover:bg-slate-900 transition-colors"
        onClick={copyAddress}
      >
        <div className="flex items-center gap-2">
          <Wallet className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-400">Wallet</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono text-slate-300">
            {truncateAddress(shopAddress)}
          </span>
          <button className="p-1 hover:bg-slate-700 rounded transition-colors">
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-slate-400" />
            )}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-300">
          Payment Amount
        </label>
        <div className="relative">
          <input
            type="text"
            value={amount}
            onChange={handleAmountChange}
            placeholder="0.00"
            className="input-field text-3xl font-bold text-center pr-16"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-slate-400">
            USDC
          </span>
        </div>
        {balance && (
          <p className="text-sm text-slate-400 text-right">
            Balance: {balance.USDC.toFixed(2)} USDC
          </p>
        )}
        {error && (
          <p className="text-sm text-red-400 text-center">{error}</p>
        )}
      </div>

      <button
        onClick={handlePay}
        disabled={!isValidAmount || isProcessing}
        className="btn-primary w-full h-14 text-lg flex items-center justify-center gap-2"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            Pay {amount || '0'} USDC
          </>
        )}
      </button>
    </div>
  );
}
