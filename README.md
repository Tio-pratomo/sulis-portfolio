# Sulistio - Portfolio Frontend Developer

Portfolio profesional saya sebagai Frontend Developer yang berfokus pada teknologi React, JavaScript, dan teknologi web modern lainnya. Proyek ini dibangun menggunakan React dan Vite sebagai bundler, serta menggunakan Tailwind CSS untuk styling.

## Fitur Utama

- **Desain Responsif**: Tampilan yang optimal di berbagai perangkat, dari desktop hingga mobile
- **SEO Friendly**: Dilengkapi dengan meta tag Open Graph dan Twitter Card untuk optimalisasi media sosial
- **Performance Optimized**: Dibangun dengan pendekatan yang memprioritaskan kecepatan dan performa
- **Modern UI/UX**: Antarmuka yang menarik dan pengalaman pengguna yang baik
- **Loading Screen**: Tampilan loading yang menarik saat halaman dimuat
- **Mobile Menu**: Navigasi mobile yang responsif

## Teknologi yang Digunakan

- **React** v19.1.1: Library JavaScript untuk membangun antarmuka pengguna
- **Vite** (rolldown): Build tool modern yang cepat dan efisien
- **Tailwind CSS** v4.1.14: Framework CSS utility-first untuk styling
- **JavaScript (ES6+)**: Bahasa pemrograman utama
- **React DOM**: Untuk rendering komponen ke DOM

## Struktur Proyek

```
src/
├── components/
│   ├── sections/
│   │   ├── Home.jsx      # Bagian beranda
│   │   ├── About.jsx     # Bagian tentang saya
│   │   ├── Project.jsx   # Bagian proyek
│   │   └── Contact.jsx   # Bagian kontak
│   ├── SEO.jsx          # Komponen untuk optimasi SEO
│   ├── LoadinScreen.jsx # Layar loading
│   ├── Navbar.jsx       # Navigasi desktop
│   └── MobileMenu.jsx   # Navigasi mobile
├── App.jsx              # Komponen utama aplikasi
├── main.jsx             # Titik masuk aplikasi
└── index.css            # Styling global
```

## Instalasi

1. Clone repositori ini:
```bash
git clone <URL_REPOSITORI_INI>
```

2. Masuk ke direktori proyek:
```bash
cd main-portfolio
```

3. Instal dependensi:
```bash
pnpm install
```

4. Jalankan server development:
```bash
pnpm dev
```

5. Buka browser dan kunjungi [http://localhost:5173](http://localhost:5173)

## Skrip Tersedia

- `pnpm dev` - Menjalankan aplikasi di mode development
- `pnpm build` - Membuat versi production dari aplikasi
- `pnpm lint` - Menjalankan ESLint untuk mengecek kode
- `pnpm preview` - Melihat pratinjau build production lokal

## Optimasi SEO dan Media Sosial

Proyek ini telah dioptimalkan untuk mesin pencari dan media sosial:

- Meta tag Open Graph untuk tampilan saat dibagikan di Facebook dan platform lainnya
- Twitter Card untuk tampilan optimal saat dibagikan di Twitter
- **Catatan Penting**: Untuk tampilan optimal di media sosial, pastikan file `og-image.jpg` (Open Graph image) telah disediakan di folder `public/` dengan ukuran 1200x630 pixel

## Deployment

Proyek ini siap untuk dideploy di berbagai platform hosting modern seperti Vercel, Netlify, atau Cloudflare Pages. Konfigurasi default menggunakan Vercel sebagai contoh (berdasarkan URL yang terdapat di file).

## Kontribusi

Jika Anda ingin berkontribusi pada pengembangan portfolio ini, silakan buat pull request dengan deskripsi yang jelas tentang perubahan yang ingin Anda tambahkan.

## Lisensi

Proyek ini bersifat pribadi sebagai bagian dari portfolio profesional. Silakan hubungi saya untuk penggunaan komersial.

## Kontak

Ingin berdiskusi proyek atau bekerja sama? Anda dapat menghubungi saya melalui fitur kontak yang tersedia di portfolio.