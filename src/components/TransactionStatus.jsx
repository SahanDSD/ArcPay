import { CheckCircle, XCircle, Loader2, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { PAYMENT_STATUS } from '../utils/arcPayment';

export function TransactionStatus({ 
  status, 
  transaction, 
  error, 
  onRetry,
  onDone 
}) {
  const [copied, setCopied] = useState(false);

  const copyHash = async () => {
    if (transaction?.hash) {
      try {
        await navigator.clipboard.writeText(transaction.hash);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  };

  if (status === PAYMENT_STATUS.PENDING) {
    return (
      <div className="card text-center space-y-4 animate-fade-in">
        <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto">
          <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">Processing Payment</h2>
          <p className="text-slate-400">Please wait while we confirm your transaction...</p>
        </div>
        <div className="p-4 bg-slate-900/50 rounded-lg">
          <p className="text-sm text-slate-500">This may take a few seconds</p>
        </div>
      </div>
    );
  }

  if (status === PAYMENT_STATUS.SUCCESS) {
    return (
      <div className="card card-glow text-center space-y-6 animate-bounce-in">
        <div className="space-y-2">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-10 h-10 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-emerald-400">Payment Successful!</h2>
          <p className="text-slate-400">
            You paid {transaction?.amount} USDC to {transaction?.shopName}
          </p>
        </div>

        <div className="space-y-3">
          <div className="p-4 bg-slate-900/50 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Transaction Hash</span>
              <button
                onClick={copyHash}
                className="p-1 hover:bg-slate-700 rounded transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
            <p className="text-sm font-mono text-slate-300 break-all">
              {transaction?.hash}
            </p>
          </div>

          {transaction?.explorerUrl && (
            <a
              href={transaction.explorerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full flex items-center justify-center gap-2"
            >
              View on Explorer
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <button onClick={onDone} className="btn-primary w-full">
          Done
        </button>
      </div>
    );
  }

  if (status === PAYMENT_STATUS.FAILED) {
    return (
      <div className="card text-center space-y-4 animate-fade-in">
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
          <XCircle className="w-10 h-10 text-red-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-red-400 mb-2">Payment Failed</h2>
          <p className="text-slate-400">{error || 'An unknown error occurred'}</p>
        </div>

        <div className="flex gap-3">
          <button onClick={onRetry} className="btn-primary flex-1">
            Try Again
          </button>
          <button onClick={onDone} className="btn-secondary flex-1">
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return null;
}
