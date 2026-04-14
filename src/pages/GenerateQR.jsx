import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QRGenerator } from '../components/QRGenerator';

export function GenerateQR() {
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
          <h1 className="text-2xl font-bold">Generate QR Code</h1>
          <p className="text-sm text-slate-400 mt-1">
            Create a payment QR code for your shop
          </p>
        </div>
      </header>

      <main className="max-w-md mx-auto p-6">
        <QRGenerator />
      </main>
    </div>
  );
}
