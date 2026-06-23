<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Website Toko Baju Online (E-commerce Fashion)

### EXECUTIVE SUMMARY & OBJECTIVES

Proyek ini bertujuan membangun website e-commerce fashion dengan arsitektur modern (Next.js App Router, TypeScript, Tailwind CSS, Shadcn/ui, Zustand, TanStack Query). Platform ini dirancang scalable, clean code, dan siap migrasi dari dummy data ke real API tanpa refactor besar. Target performa meliputi skor Core Web Vitals >90, LCP <2.5s, SEO score >95, dan skalabilitas long term.

---

## 1\. SYSTEM ARCHITECTURE & DATA FLOW (DUMMY TO REAL API READY)

### Skema TypeScript Interface (Model Data Utama)

```typescript
// models/product.ts
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  categories: string\[\];
  images: string\[\];
  colors: ColorVariant\[\];
  sizes: SizeVariant\[\];
  variants: ProductVariant\[\];
  rating: number;
}

export interface ColorVariant {
  color: string;
  hex: string;
  image?: string;
}

export interface SizeVariant {
  size: 'S' | 'M' | 'L' | 'XL';
}

export interface ProductVariant {
  color: string;
  size: string;
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}

export interface CartItem {
  id: string; // product id
  name: string;
  image: string;
  price: number;
  discountPrice?: number;
  color: string;
  size: string;
  quantity: number;
  maxStock: number;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  wishlist: string\[\];
  cart: CartItem\[\];
}

export interface Order {
  id: string;
  status: 'PENDING_PAYMENT' | 'SUCCESS' | 'FAILED' | 'CANCELLED';
  items: CartItem\[\];
  address: Address;
  shippingMethod: ShippingMethod;
  shippingCost: number;
  total: number;
  paymentMethod: 'VA' | 'QRIS';
  paymentInstruction?: string;
  createdAt: string;
}

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  province: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  price: number;
}

```

### Struktur Data Dummy JSON (Local DB di Fase Awal)

```json
// contoh data product.json
\[
  {
    "id": "p1",
    "name": "T-Shirt Polos Premium",
    "slug": "tshirt-polos-premium",
    "description": "T-shirt bahan katun premium dengan berbagai varian warna dan ukuran.",
    "price": 150000,
    "discountPrice": 120000,
    "categories": \["tshirt", "basic"\],
    "images": \["/img/p1-1.jpg", "/img/p1-2.jpg"\],
    "colors": \[
      { "color": "Putih", "hex": "#ffffff" },
      { "color": "Hitam", "hex": "#000000" },
      { "color": "Abu", "hex": "#cccccc" }
    \],
    "sizes": \[
      { "size": "S" }, { "size": "M" }, { "size": "L" }, { "size": "XL" }
    \],
    "variants": \[
      {"color": "Putih", "size": "S", "stock": 10},
      {"color": "Putih", "size": "M", "stock": 8},
      {"color": "Hitam", "size": "L", "stock": 5},
      {"color": "Abu", "size": "XL", "stock": 0}
    \],
    "rating": 4.8
  }
\]

```

### Simulasi Data Dummy via TanStack Query

```typescript
import { useQuery } from '@tanstack/react-query';
async function fetchProducts() {
  await new Promise((res) => setTimeout(res, 500)); // Simulasi delay API
  const response = await import('../data/products.json');
  return response.default;
}
export function useProducts() {
  return useQuery({
    queryKey: \['products'\],
    queryFn: fetchProducts,
    staleTime: 5 \* 60 \* 1000,
  }); // tersedia isLoading & isError
}
// Penggantian ke real API tinggal mengubah fetcher saja

```

State, loading, error, dan data management identik dengan API real.

---

## 2\. DETAILED FEATURE REQUIREMENTS (SITEMAP & FUNCTIONAL SPECS)

### A. HOME (Beranda)

* Hero Banner (Next/Image, responsive)
* Kategori Populer (section card, icon/foto kategori)
* Produk Terlaris (Carousel, horizontal scroll)
* Section Promo/Diskon
* SEO: Server-side static metadata, og:image, friendly URLs

### B. HALAMAN PRODUK (Katalog/Listing)

* Pagination (SSR, TanStack Query) / Infinite Scroll (Client)
* Filter Kompleks:
  * Kategori (multiselect)
  * Rentang Harga (slider, min-max)
  * Ukuran (checkbox S/M/L/XL)
  * Warna (color swatch)
  * Rating (>= bintang x)
  * Sort (dropdown: terbaru, terpopuler, harga asc/desc)
* Search dengan debounce (300ms), hasil responsif tanpa lag
* State filter/search tersimpan di URL query, sinkron antara UI & URL

### C. HALAMAN DETAIL PRODUK

* Image Gallery (Next/Image, zoom-on-hover)
* Pilih Varian Warna & Ukuran
* Validasi real-time stock, tombol Add to Cart disabled jika stock 0
* Input Quantity dengan max batas stock
* Tabs: Deskripsi & Spesifikasi (Shadcn Tabs)
* Section Produk Terkait (kategori sama, horizontal scroll)
* Dynamic SEO Metadata (per produk), OG Tag otomatis

### D. FITUR WISHLIST

* Wishlist tersimpan di Zustand, persist ke localStorage
* Pengguna dapat tambah/hapus via icon (card/list)
* Hanya update UI, tanpa API otentikasi

### E. FITUR CART (Keranjang)

* State di Zustand (persisted)
* Aksi dasar: addToCart, removeFromCart, updateQuantity, clearCart
* Perhitungan diskon, subtotal, total secara otomatis
* UI feedback (toast, animasi, error untuk stok habis)

### F. ALUR CHECKOUT (Mock)

* Step 1: Form alamat (Zod validation, show error inline)
* Step 2: Pilih pengiriman (simulasi ongkir: JNE/J&T, harga statis)
* Step 3: Payment dummy, klik Bayar Sekarang -> status Order ke `PENDING_PAYMENT` -> instruksi VA/QRIS -> tombol Selesai Pembayaran -> status ke `SUCCESS`, cart kosong otomatis
* Semua state order/checkout disimpan in-memory (dummy)

---

## 3\. NON-FUNCTIONAL REQUIREMENTS

* Kode: ESLint (airbnb base), Prettier (2-spasi, trailing comma)
* Strict typing, separation by feature-folder/module
* Setiap fitur modular, tidak ada import silang antar modul kecuali shared
* Setiap fetcher data harus `[asynchronous, proper loading/error states]`
* Testing: Coverage minimal 70% untuk komponen/logic utama
* SEO: Gunakan Next.js metadata API, pastikan semua halaman utama SSR/ISR, katalog pakai ISR revalidate 5-10 menit, checkout selalu SSR/dynamic
* UI: Responsif (Tailwind breakpoints), dark mode ready, aksesibilitas minimal (kontras, semantic element)
* Deployment: Next.js Vercel/Node, image optimization (Next/image), caching headers optimal untuk asset static

---

## 4\. STRUKTUR FOLDER (Feature-Driven)

```text
  ├─ app/
  |    ├─ (routes)
  ├─ features/
  │    ├─ products/
  │    │     ├─ components/
  │    │     ├─ hooks/
  │    │     ├─ api/
  │    │     └─ types.ts
  │    ├─ cart/
  │    ├─ wishlist/
  │    ├─ checkout/
  │    └─ categories/
  ├─ shared/
  │    ├─ ui/
  │    ├─ lib/
  │    └─ utils/
  ├─ data/ \[dummy local json\]
  ├─ pages/(for legacy/routes)

```

---

## 5\. ROADMAP, ESTIMASI, & TIM

### Project Estimate: Medium (2-4 weeks, dummy-to-API migration ready)

### Tim: Small — 2 developer (fullstack/FE), 1 UI Designer (opsional)

### Suggested Phases

* **Phase 1 (7–10 hari):**

  * Skeleton folder/module (feature-driven), implement dummy data, homepage, katalog, SEO dasar
  * (Dev, Design). Dependensi: UI Asset & Dummy JSON siap.

* **Phase 2 (5–7 hari):**

  * Halaman detail produk, fitur cart, wishlist state, client validation
  * (Dev). Dependensi: Slicing detail & state hooks.

* **Phase 3 (5–7 hari):**

  * Checkout mock, flow order end-to-end, pengujian state, simulasi payment
  * (Dev). Dependensi: Checkout design & UX copy.

* **Phase 4 (opsional, <1 minggu):**

  * Persiapan migrasi ke real API (ganti fetcher, test data flow)
  * (Dev, review)

---

## 6\. METRICS OF SUCCESS

### User-Centric Metrics:

* Page LCP <2.5s, FID <100ms (Web Vitals, measured Lighthouse/Field)
* User conversion rate (checkout/visit >3%)
* User retention (wishlist usage, returning users)

### Business Metrics:

* Order success >95%, cart abandonment <25%
* Organic SEO traffic naik 20%/quarter

### Technical Metrics:

* Error rate <1% di fetcher & form
* Test coverage utama >70%
* Deployment success tanpa downtime

### Tracking Plan:

* Pageview (home, katalog, produk, cart)
* Click hingga Add to Cart, Add to Wishlist
* Complete order, abandon cart, payment button
* Error events (fetcher, stock, form submit)

---

## 7\. NARRATIVE (EXAMPLE STORY)

Amira, seorang mahasiswa, mencari kaos polos stylish di Toko Baju Online. Ia mudah menemukan produk incaran dengan filter harga, warna, ukuran, dan search cepat. Ia memilih varian, memastikan stok tersedia, lalu menambah ke keranjang dan checkout. Proses pembayaran disimulasikan jelas—Amira menerima konfirmasi dan instruksi pembayaran VA secara real-time. Setelah bayar, cart otomatis kosong dan status order sukses. Pengalaman ini seamless, cepat, dan nyaman—mendorong Amira merekomendasikan toko kepada teman. Website tetap stabil bahkan saat traffic tinggi berkat arsitektur scalable, dan tim developer dengan mudah upgrade ke API riil lewat pengganti fetcher sederhana, mempercepat time-to-market dan cost control.