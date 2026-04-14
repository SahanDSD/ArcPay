import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PaymentForm } from '../components/PaymentForm';
import { TransactionStatus } from '../components/TransactionStatus';
import { WalletButton } from '../components/WalletButton';
import { useWallet } from '../hooks/useWallet';
import { usePayment } from '../hooks/usePayment';
import { useEffect } from 'react';

export function Pay() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const wallet = useWallet();
  const payment = usePayment();

  const shopAddress = searchParams.get('wallet');
  const shopName = searchParams.get('shop');

  useEffect(() => {
    if (!shopAddress || !shopName) {
      navigate('/scan');
    }
  }, [shopAddress, shopName, navigate]);

  const handlePay = async (amount) => {
    if (!wallet.walletAddress) {
      return;
    }

    try {
      await payment.pay({
        from: wallet.walletAddress,
        to: shopAddress,
        amount,
        shopName,
      });
    } catch (err) {
      console.error('Payment failed:', err);
    }
  };

  const handleRetry = () => {
    payment.reset();
  };

  const handleDone = () => {
    payment.reset();
    navigate('/');
  };

  if (!shopAddress || !shopName) {
    return null;
  }

  const showPaymentForm = payment.status === payment.PAYMENT_STATUS.IDLE;
  const showTransactionStatus = [
    payment.PAYMENT_STATUS.PENDING,
    payment.PAYMENT_STATUS.SUCCESS,
    payment.PAYMENT_STATUS.FAILED,
  ].includes(payment.status);

  return (
    <div className="min-h-screen pb-24">
      <header className="p-6 border-b border-slate-800">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              to="/scan" 
              className="text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold">Payment</h1>
              <p className="text-xs text-slate-400">Review and confirm</p>
            </div>
          </div>
          <WalletButton
            isConnected={wallet.isConnected}
            isConnecting={wallet.isConnecting}
            walletAddress={wallet.walletAddress}
            balance={wallet.balance}
            onConnect={wallet.connect}
            onDisconnect={wallet.disconnect}
          />
        </div>
      </header>

      <main className="max-w-md mx-auto p-6">
        {!wallet.isConnected && (
          <div className="mb-6 p-4 bg-amber-500/20 border border-amber-500/30 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <p className="text-sm text-amber-200">
              Connect your wallet to make payment
            </p>
          </div>
        )}

        {showPaymentForm && (
          <PaymentForm
            shopName={shopName}
            shopAddress={shopAddress}
            onPay={handlePay}
            isProcessing={payment.status === payment.PAYMENT_STATUS.PENDING}
            balance={wallet.balance}
          />
        )}

        {showTransactionStatus && (
          <TransactionStatus
            status={payment.status}
            transaction={payment.transaction}
            error={payment.error}
            onRetry={handleRetry}
            onDone={handleDone}
          />
        )}
      </main>
    </div>
  );
}
