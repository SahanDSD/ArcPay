# ArcPay Scan

A modern QR code payment system built with React and Tailwind CSS, enabling USDC payments via Arc blockchain.

## Features

- **QR Code Generation**: Shops can create payment QR codes containing wallet address and shop name
- **QR Scanning**: Customers scan shop QR codes using their device camera
- **Payment Processing**: Send USDC payments via Arc blockchain
- **Mock Wallet**: Built-in mock wallet for testing (1000 USDC balance)
- **Payment History**: Local storage-based transaction history
- **Dark Mode**: Beautiful dark cyberpunk UI theme
- **Mobile-First**: Responsive design optimized for mobile devices

## Tech Stack

- React 18
- Vite
- React Router DOM v6
- Tailwind CSS v4
- qrcode.react (QR generation)
- @yudiel/react-qr-scanner (QR scanning)
- Lucide React (icons)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd arcpay-scan
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Project Structure

```
arcpay-scan/
├── src/
│   ├── components/
│   │   ├── QRGenerator.jsx      # QR code generation component
│   │   ├── QRScanner.jsx        # QR code scanning component
│   │   ├── PaymentForm.jsx      # Payment amount input form
│   │   ├── TransactionStatus.jsx # Success/failure states
│   │   ├── WalletButton.jsx     # Wallet connection button
│   │   ├── PaymentHistory.jsx   # Transaction history list
│   │   └── Navbar.jsx           # Bottom navigation bar
│   ├── pages/
│   │   ├── Home.jsx             # Landing page
│   │   ├── GenerateQR.jsx        # QR generator for shops
│   │   ├── Scan.jsx             # QR scanner for customers
│   │   ├── Pay.jsx              # Payment confirmation page
│   │   └── History.jsx          # Payment history page
│   ├── utils/
│   │   ├── qrParser.js          # QR URL parsing utilities
│   │   ├── arcPayment.js        # Mock Arc payment integration
│   │   └── storage.js           # LocalStorage utilities
│   ├── hooks/
│   │   ├── useWallet.js         # Wallet connection hook
│   │   └── usePayment.js        # Payment processing hook
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
└── postcss.config.js
```

## How It Works

### For Shops

1. Go to **Generate QR** page
2. Enter your shop name
3. Enter your wallet address
4. Click **Generate QR Code**
5. Download and print the QR code to display in your shop

### For Customers

1. Go to **Scan** page
2. Allow camera access
3. Point camera at shop's QR code
4. Enter payment amount (USDC)
5. Connect your wallet (mock wallet available)
6. Click **Pay Now**
7. Wait for confirmation
8. View transaction hash and history

## QR Code Format

The QR codes contain deep links in this format:
```
arcpay://pay?wallet=WALLET_ADDRESS&shop=SHOP_NAME
```

## Mock Payment System

The app includes a mock payment system that simulates Arc blockchain transactions:
- 95% success rate (5% random failure for testing error states)
- ~2 second transaction processing time
- Mock transaction hashes
- Realistic error handling

## Arc Blockchain Integration

The payment module (`src/utils/arcPayment.js`) is structured for easy integration with the real Arc Commerce SDK:

```javascript
// Current mock implementation
export async function sendPayment({ from, to, amount, token }) {
  // Mock delay and response
}

// Future real implementation
export async function sendPayment({ from, to, amount, token }) {
  // Replace with actual Arc SDK call
  // const result = await arcCommerce.transfer(from, to, amount, token);
  // return result;
}
```

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## License

MIT
