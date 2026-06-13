# 🥐 AAC Bakery Website

Website profesional untuk AAC Bakery Sdn. Bhd. dengan Next.js 16, TypeScript, Tailwind CSS, dan shadcn/ui.

## ✨ Fitur

- 🎨 Desain modern dengan warna warm (orange/amber)
- 📱 Fully responsive (desktop & mobile)
- 🛒 Shopping cart functionality
- 🔍 Filter produk berdasarkan kategori
- 📝 Contact form
- 🧭 Smooth navigation
- 🦶 Sticky footer

## 📦 Cara Menggunakan

### **Prerequisites**
- Node.js 18+ atau Bun runtime
- npm, yarn, atau pnpm

### **Installation**

1. **Extract/Download** project ini
2. Buka terminal di folder project
3. Install dependencies:

```bash
# Menggunakan npm
npm install

# Atau menggunakan yarn
yarn install

# Atau menggunakan pnpm
pnpm install

# Atau menggunakan bun
bun install
```

### **Menjalankan Development Server**

```bash
# npm
npm run dev

# yarn
yarn dev

# pnpm
pnpm dev

# bun
bun run dev
```

Website akan berjalan di: **http://localhost:3000**

### **Build untuk Production**

```bash
# npm
npm run build

# yarn
yarn build

# pnpm
pnpm build

# bun
bun run build
```

### **Menjalankan Production Server**

```bash
# npm
npm start

# yarn
yarn start

# pnpm
pnpm start

# bun
bun run start
```

## 📁 Struktur Project

```
.
├── src/
│   ├── app/
│   │   ├── page.tsx          # Halaman utama (semua konten website)
│   │   ├── layout.tsx        # Layout global
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   └── ui/               # Komponen shadcn/ui
│   └── lib/
│       ├── db.ts             # Database client (Prisma)
│       └── utils.ts          # Utility functions
├── public/                   # Static assets (gambar, dll)
├── package.json              # Dependencies & scripts
├── tailwind.config.ts        # Tailwind CSS config
├── next.config.ts            # Next.js config
└── tsconfig.json             # TypeScript config
```

## 🛠️ Cara Modifikasi

### **Mengubah Konten**

Buka `src/app/page.tsx` untuk mengubah:
- Nama bakery
- Deskripsi produk
- Informasi kontak
- Warna tema
- Teks lainnya

### **Mengubah Produk**

Cari array `products` di `src/app/page.tsx`:

```typescript
const products: Product[] = [
  {
    id: 1,
    name: 'Nama Produk',
    description: 'Deskripsi produk',
    price: 'RM 10.00',
    category: 'roti-sweet',
    popular: true  // true jika best seller
  }
];
```

### **Mengubah Kategori**

Cari array `categories` di `src/app/page.tsx`:

```typescript
const categories = [
  { id: 'all', name: 'Semua' },
  { id: 'roti-sweet', name: 'Roti Manis' },
  // Tambah kategori lain...
];
```

### **Mengubah Warna**

Website menggunakan Tailwind CSS. Ganti class warna:
- `bg-orange-500` → warna background
- `text-orange-600` → warna teks
- `from-orange-500` → warna gradient

## 🚀 Deployment

### **Vercel (Recommended)**
1. Push ke GitHub
2. Buka [vercel.com](https://vercel.com)
3. Import repository
4. Deploy!

### **Netlify**
1. Run `npm run build`
2. Upload folder `.next/standalone`
3. Configure redirects jika perlu

### **VPS/Hosting**
```bash
npm run build
npm start
```

## 📝 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State**: React Hooks (useState)
- **Runtime**: Bun/Node.js

## 📄 License

© 2024 AAC Bakery Sdn. Bhd. All rights reserved.

---

## 💡 Support

Jika ada pertanyaan, hubungi:
- Email: support@aacbakery.com
- Phone: +60 3-XXXX XXXX

---
Made with ❤️ for AAC Bakery