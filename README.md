# Portofolio Dimas Wahyu

React + Vite + Tailwind CSS. Tema langit malam, proyek berbentuk boarding pass, sertifikat berbentuk stempel paspor, jalur penerbangan di tepi kiri, dan pesawat kertas yang mengikuti kursor.

## Menjalankan
```bash
npm install
npm run dev        # buka alamat yang tampil (http://localhost:5173)
npm run build      # hasil ada di folder dist/
```

## Mode pesawat (opsional)
Tombol **✈ Mainkan pesawat** (menu dan hero) membuka langit layar penuh: terbangkan pesawat 3D ke tujuh pulau, mendarat untuk membaca isinya, tur otomatis, boost (Spasi), dan peta mini. Kodenya terpisah di `src/game/` dan hanya dimuat saat tombol ditekan (Three.js tidak membebani halaman utama). Isi kartu pulau diambil dari `src/data/`, jadi cukup edit satu tempat.

## Struktur
```
src/
  data/         ISI PORTOFOLIO: profile.js, projects.js, experience.js, skills.js, certificates.js
  components/   Navbar, Hero, About, Experience, Projects, Achievements, Skills, Certificates, Contact, ...
  hooks/        useScrollSpy (menu aktif + progres scroll)
  game/         engine.js (fisika, gambar, input), plane3d.js, audio.js, stations.js
  assets/       foto.jpg (ganti dengan foto Anda)
  index.css     palet langit malam + gaya bersama

Warna tiap bagian diambil dari `src/game/stations.js` (sama dengan warna pulau di mode pesawat).
```
Untuk mengubah isi, cukup edit file di `src/data/`.

## Deploy ke GitHub Pages
1. Push ke branch `main`.
2. Di GitHub: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. Setiap push akan membangun dan mengunggah situs otomatis (lihat `.github/workflows/deploy.yml`).
