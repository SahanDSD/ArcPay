import { Link } from 'react-router-dom';
import { QrCode, Scan, Zap, Shield, Smartphone } from 'lucide-react';
import { WalletButton } from '../components/WalletButton';
import { useWallet } from '../hooks/useWallet';

export function Home() {
  const wallet = useWallet();

  return (
    <div className="min-h-screen pb-24">
      <header className="p-6 border-b border-slate-800">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">ArcPay</h1>
              <p className="text-xs text-slate-400">Scan & Pay</p>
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

      <main className="max-w-md mx-auto p-6 space-y-6">
        <div className="text-center space-y-4 py-8">
          <h2 className="text-4xl font-bold">
            <span className="text-gradient">Pay with</span>
            <br />
            <span className="text-gradient">a Scan</span>
          </h2>
          <p className="text-slate-400 max-w-sm mx-auto">
            The fastest way to pay with USDC on Arc blockchain. 
            Scan, enter amount, done.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Link to="/generate" className="card hover:border-indigo-500/50 transition-all group">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-500/30 transition-colors">
              <QrCode className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="font-semibold mb-1">Generate QR</h3>
            <p className="text-sm text-slate-400">Create a payment QR code for your shop</p>
          </Link>

          <Link to="/scan" className="card hover:border-violet-500/50 transition-all group">
            <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-violet-500/30 transition-colors">
              <Scan className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="font-semibold mb-1">Scan & Pay</h3>
            <p className="text-sm text-slate-400">Scan a shop's QR to make payment</p>
          </Link>
        </div>

        <div className="card bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700/50">
          <h3 className="font-semibold mb-4">Why ArcPay?</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-indigo-500/20 rounded-lg mt-0.5">
                <Smartphone className="w-4 h-4 text-indigo-400" />
              </div>
              <div>
                <p className="font-medium text-sm">Mobile-First</p>
                <p className="text-xs text-slate-400">Designed for quick payments on the go</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-500/20 rounded-lg mt-0.5">
                <Zap className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="font-medium text-sm">Instant Settlement</p>
                <p className="text-xs text-slate-400">Payments confirmed in seconds</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-violet-500/20 rounded-lg mt-0.5">
                <Shield className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <p className="font-medium text-sm">Secure</p>
                <p className="text-xs text-slate-400">Built on Arc blockchain security</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
