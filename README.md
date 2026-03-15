# ShopFlow — Google Pay / UPI Store

A Next.js e-commerce store with dynamic UPI QR checkout. The cart total auto-fills in the QR — customers just scan and enter their PIN.

## 🚀 Deploy to Vercel (3 steps)

### Option A — Vercel CLI (fastest)
```bash
npm i -g vercel
cd shopflow
npm install
vercel
```
Follow the prompts → your store is live!

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo → click **Deploy**

That's it. Vercel auto-detects Next.js. No config needed.

## 💻 Run locally
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## ⚙️ Customise your store

### Change UPI details
Edit `lib/data.ts`:
```ts
export const UPI_ID = 'knikraj005@oksbi'   // ← your UPI ID
export const PAYEE  = 'Nikhil Kumar Pillay' // ← your name
```

### Change products
Edit the `PRODUCTS` array in `lib/data.ts`:
```ts
export const PRODUCTS = [
  { id: 1, name: 'Your Product', emoji: '📦', price: 999, desc: 'Description here.' },
  // add more...
]
```

## 📁 Project structure
```
shopflow/
├── app/
│   ├── layout.tsx      # Root layout + metadata
│   ├── page.tsx        # Main store page
│   └── globals.css     # Global styles
├── components/
│   ├── PaymentModal.tsx # UPI QR payment modal
│   ├── QRCodeDisplay.tsx# Dynamic QR generator
│   └── Toast.tsx        # Notification toast
├── lib/
│   └── data.ts          # Products, UPI config, helpers
├── next.config.js
├── package.json
└── vercel.json
```

## 💡 How UPI pre-fill works
The QR encodes a UPI deep-link:
```
upi://pay?pa=knikraj005@oksbi&pn=Nikhil+Kumar+Pillay&am=2500.00&cu=INR
```
All UPI apps (GPay, PhonePe, Paytm, BHIM) read the `am` parameter and pre-fill the amount automatically.
