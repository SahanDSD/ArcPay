import { Wallet, LogOut, Loader2 } from 'lucide-react';
import { truncateAddress } from '../utils/qrParser';

export function WalletButton({ 
  isConnected, 
  isConnecting, 
  walletAddress, 
  balance,
  onConnect, 
  onDisconnect 
}) {
  if (isConnecting) {
    return (
      <button disabled className="btn-secondary flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        Connecting...
      </button>
    );
  }

  if (isConnected && walletAddress) {
    return (
      <div className="flex items-center gap-3">
        {balance && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/20 rounded-full">
            <span className="text-xs text-emerald-400 font-medium">
              {balance.USDC.toFixed(2)} USDC
            </span>
          </div>
        )}
        <button
          onClick={onDisconnect}
          className="btn-ghost flex items-center gap-2 text-sm"
        >
          <div className="w-2 h-2 bg-emerald-400 rounded-full" />
          <span className="font-mono">{truncateAddress(walletAddress, 8, 6)}</span>
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <button onClick={onConnect} className="btn-primary flex items-center gap-2">
      <Wallet className="w-4 h-4" />
      Connect Wallet
    </button>
  );
}
