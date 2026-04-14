import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Store, Wallet } from 'lucide-react';
import { createArcPayURL, isValidWalletAddress } from '../utils/qrParser';

export function QRGenerator() {
  const [shopName, setShopName] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [qrData, setQrData] = useState('');
  const [errors, setErrors] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!shopName.trim()) {
      newErrors.shopName = 'Shop name is required';
    } else if (shopName.length > 50) {
      newErrors.shopName = 'Shop name must be 50 characters or less';
    }

    if (!walletAddress.trim()) {
      newErrors.walletAddress = 'Wallet address is required';
    } else if (!isValidWalletAddress(walletAddress)) {
      newErrors.walletAddress = 'Invalid wallet address format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGenerate = async () => {
    if (!validateForm()) return;

    setIsGenerating(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      const url = createArcPayURL(walletAddress.trim(), shopName.trim());
      setQrData(url);
    } catch (err) {
      setErrors({ generate: err.message });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    const svg = document.getElementById('qr-code-svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    canvas.width = 400;
    canvas.height = 400;

    img.onload = () => {
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, 400, 400);
      
      const link = document.createElement('a');
      link.download = `arcpay-${shopName.toLowerCase().replace(/\s+/g, '-')}-qr.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const isFormValid = shopName.trim() && walletAddress.trim();

  return (
    <div className="space-y-6">
      <div className="card space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <Store className="w-5 h-5 text-indigo-400" />
          </div>
          <h3 className="text-lg font-semibold">Shop Details</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Shop Name
          </label>
          <input
            type="text"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            placeholder="Coffee Paradise"
            className="input-field"
            maxLength={50}
          />
          {errors.shopName && (
            <p className="mt-1 text-sm text-red-400">{errors.shopName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Wallet Address
          </label>
          <input
            type="text"
            value={walletAddress}
            onChange={(e) => setWalletAddress(e.target.value)}
            placeholder="arc1yourwalletaddress..."
            className="input-field font-mono text-sm"
          />
          {errors.walletAddress && (
            <p className="mt-1 text-sm text-red-400">{errors.walletAddress}</p>
          )}
        </div>

        {errors.generate && (
          <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
            <p className="text-sm text-red-400">{errors.generate}</p>
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={!isFormValid || isGenerating}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wallet className="w-5 h-5" />
              Generate QR Code
            </>
          )}
        </button>
      </div>

      {qrData && (
        <div className="card-glow animate-fade-in space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-white rounded-xl">
              <QRCodeSVG
                id="qr-code-svg"
                value={qrData}
                size={240}
                level="H"
                includeMargin={true}
              />
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-2xl font-bold text-gradient">{shopName}</p>
            <p className="text-sm text-slate-400 font-mono">
              {walletAddress.slice(0, 20)}...{walletAddress.slice(-8)}
            </p>
          </div>

          <button
            onClick={handleDownload}
            className="btn-secondary w-full flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download QR Code
          </button>
        </div>
      )}
    </div>
  );
}
