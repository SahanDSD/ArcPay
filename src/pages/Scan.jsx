import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QRScanner } from '../components/QRScanner';

export function Scan() {
  const navigate = useNavigate();

  const handleScanSuccess = (result) => {
    setTimeout(() => {
      navigate(`/pay?wallet=${encodeURIComponent(result.wallet)}&shop=${encodeURIComponent(result.shop)}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen pb-24">
      <header className="p-6 border-b border-slate-800">
        <div className="max-w-md mx-auto">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </Link>
          <h1 className="text-2xl font-bold">Scan QR Code</h1>
          <p className="text-sm text-slate-400 mt-1">
            Point your camera at the shop's QR code
          </p>
        </div>
      </header>

      <main className="max-w-md mx-auto p-6">
        <QRScanner onScanSuccess={handleScanSuccess} />
      </main>
    </div>
  );
}
