/**
 * QR Code Parser Utility
 * Parses ArcPay QR code URLs and extracts wallet/shop information
 */

export const ARCPAY_PROTOCOL = 'arcpay://';

export function parseArcPayURL(url) {
  if (!url) {
    return { valid: false, error: 'No URL provided' };
  }

  try {
    let parsedUrl = url;
    
    if (!url.startsWith(ARCPAY_PROTOCOL)) {
      if (url.startsWith('http://') || url.startsWith('https://')) {
        return { valid: false, error: 'Invalid ArcPay URL format' };
      }
      parsedUrl = ARCPAY_PROTOCOL + url;
    }

    const urlObj = new URL(parsedUrl);
    
    if (urlObj.protocol !== 'arcpay:') {
      return { valid: false, error: 'Not an ArcPay URL' };
    }

    const wallet = urlObj.searchParams.get('wallet');
    const shop = urlObj.searchParams.get('shop');

    if (!wallet) {
      return { valid: false, error: 'Missing wallet address' };
    }

    if (!isValidWalletAddress(wallet)) {
      return { valid: false, error: 'Invalid wallet address format' };
    }

    return {
      valid: true,
      wallet: wallet.trim(),
      shop: shop ? shop.trim() : 'Unknown Shop',
    };
  } catch (error) {
    return { valid: false, error: 'Failed to parse URL' };
  }
}

export function isValidWalletAddress(address) {
  if (!address || typeof address !== 'string') {
    return false;
  }
  
  const cleaned = address.trim();
  
  if (cleaned.length < 20 || cleaned.length > 60) {
    return false;
  }
  
  if (cleaned.includes(' ')) {
    return false;
  }
  
  if (!/^[a-zA-Z0-9]+$/.test(cleaned)) {
    return false;
  }
  
  return true;
}

export function createArcPayURL(wallet, shopName) {
  if (!wallet || !shopName) {
    throw new Error('Wallet and shop name are required');
  }

  const params = new URLSearchParams({
    wallet: wallet.trim(),
    shop: shopName.trim(),
  });

  return `${ARCPAY_PROTOCOL}pay?${params.toString()}`;
}

export function truncateAddress(address, startChars = 6, endChars = 4) {
  if (!address) return '';
  if (address.length <= startChars + endChars) return address;
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}
