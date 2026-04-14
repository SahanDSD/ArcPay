import { useState, useCallback } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import { Camera, AlertCircle, CheckCircle } from 'lucide-react';
import { parseArcPayURL } from '../utils/qrParser';

export function QRScanner({ onScanSuccess }) {
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleScan = useCallback(async (result) => {
    if (isProcessing || scanResult) return;

    if (result && result.length > 0) {
      const rawValue = result[0].rawValue;
      setIsProcessing(true);
      setError(null);

      await new Promise(resolve => setTimeout(resolve, 500));

      const parsed = parseArcPayURL(rawValue);

      if (parsed.valid) {
        setScanResult(parsed);
        if (onScanSuccess) {
          onScanSuccess(parsed);
        }
      } else {
        setError(parsed.error || 'Invalid QR code');
      }

      setIsProcessing(false);
    }
  }, [isProcessing, scanResult, onScanSuccess]);

  const handleError = (err) => {
    console.error('Scanner error:', err);
    setError('Camera access denied or unavailable');
  };

  const handleReset = () => {
    setScanResult(null);
    setError(null);
  };

  if (error) {
    return (
      <div className="card space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-500/20 rounded-full">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-400">Scan Failed</h3>
            <p className="text-sm text-slate-400">{error}</p>
          </div>
        </div>

        <button onClick={handleReset} className="btn-primary w-full">
          Try Again
        </button>
      </div>
    );
  }

  if (scanResult) {
    return (
      <div className="card card-glow animate-bounce-in space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500/20 rounded-full">
            <CheckCircle className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-emerald-400">QR Scanned!</h3>
            <p className="text-sm text-slate-400">Redirecting to payment...</p>
          </div>
        </div>

        <div className="space-y-2 p-4 bg-slate-900/50 rounded-lg">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Shop</p>
            <p className="text-xl font-bold text-gradient">{scanResult.shop}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Wallet</p>
            <p className="text-sm font-mono text-slate-300">
              {scanResult.wallet.slice(0, 16)}...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="card p-0 overflow-hidden">
        <div className="relative">
          <div className="bg-slate-900 aspect-square max-w-md mx-auto">
            <Scanner
              onScan={handleScan}
              onError={handleError}
              constraints={{
                facingMode: 'environment',
              }}
              components={{
                audio: false,
                torch: false,
              }}
              styles={{
                container: { width: '100%', height: '100%' },
                video: { width: '100%', height: '100%', objectFit: 'cover' },
              }}
            />
          </div>

          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="w-64 h-64 border-4 border-indigo-500 rounded-2xl scan-line" />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/80" />
        </div>
      </div>

      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-slate-400">
          <Camera className="w-5 h-5" />
          <span>Position QR code within the frame</span>
        </div>
        {isProcessing && (
          <div className="flex items-center justify-center gap-2 text-indigo-400">
            <div className="w-5 h-5 border-2 border-indigo-400/30 border-t-indigo-400 rounded-full animate-spin" />
            <span>Processing...</span>
          </div>
        )}
      </div>

      <div className="card bg-slate-900/50">
        <p className="text-sm text-slate-400 text-center">
          Scan the shop's ArcPay QR code to make a payment
        </p>
      </div>
    </div>
  );
}
