import { Clock, CheckCircle, XCircle, Loader2, ExternalLink } from 'lucide-react';
import { getPaymentHistory } from '../utils/storage';
import { useEffect, useState } from 'react';

export function PaymentHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getPaymentHistory());
  }, []);

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'pending':
        return <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-slate-400" />;
    }
  };

  if (history.length === 0) {
    return (
      <div className="card text-center py-12 space-y-4">
        <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto">
          <Clock className="w-8 h-8 text-slate-500" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-400">No Payments Yet</h3>
          <p className="text-sm text-slate-500 mt-1">
            Your payment history will appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {history.map((payment) => (
        <div key={payment.id} className="card py-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              {getStatusIcon(payment.status)}
              <div className="space-y-1">
                <p className="font-semibold">{payment.shopName}</p>
                <p className="text-sm text-slate-400">{formatDate(payment.timestamp)}</p>
                {payment.txHash && payment.txHash !== 'pending' && (
                  <p className="text-xs font-mono text-slate-500">
                    {payment.txHash.slice(0, 20)}...{payment.txHash.slice(-8)}
                  </p>
                )}
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gradient">
                -{payment.amount} USDC
              </p>
              <p className="text-xs text-slate-500 capitalize">{payment.status}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
