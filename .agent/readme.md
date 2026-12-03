# Achyar Portfolio

Portfolio pribadi berbasis Next.js untuk menampilkan profil, pengalaman, pendidikan, pencapaian, proyek, dan artikel teknis dalam satu situs yang responsif dan mudah dikelola.

> Status: aplikasi lama berjalan; dokumentasi proyek sedang diselaraskan dengan UNIVERSAL_AGENTS.md.

## Fitur

**Fitur inti (MVP)**
- Beranda dengan profil, hero, karya unggulan, dan tautan tentang pemilik.
- Halaman tentang yang menampilkan pengalaman kerja, pendidikan, keterampilan, dan kontak.
- Daftar proyek beserta halaman detail berbasis MDX.
- Daftar artikel blog beserta halaman detail berbasis MDX.
- Halaman pencapaian dan pelatihan.
- Metadata SEO, Open Graph, RSS, robots, dan sitemap.

**Kemudahan pakai**
- Navigasi lintas halaman, toggle tema, responsivitas, dan format konten konsisten.
- Beranda menampilkan ringkasan proyek dan artikel terbaru.
- Komponen berbagi artikel pada platform yang dikonfigurasi.
- Gambar dapat di-optimasi dan diproses oleh utilitas resize.

**Keamanan & akun**
- Proteksi rute opsional berbasis password melalui cookie sesi singkat.
- Variabel `PAGE_ACCESS_PASSWORD` wajib disiapkan untuk rute yang diproteksi.

**Fitur lanjutan (opsional)**
- Newsletter UI yang siap dikonfigurasi ke layanan mailing.
- Ekspor atau sinkronisasi konten dari sumber lain.

## Alur penggunaan

1. Pengunjung membuka beranda dan mengenal profil pemilik.
2. Pengunjung memilih tautan "Tentang" untuk melihat pengalaman, pendidikan, dan keterampilan.
3. Pengunjung membuka daftar proyek atau blog.
4. Sistem memuat metadata dan konten MDX yang sesuai slug.
5. Pengunjung membaca detail proyek/artikel dan membagikannya.
6. Mesin pencari memproses sitemap, robots, RSS, dan metadata Open Graph.

## Tech Stack

| Bagian | Teknologi |
| :--- | :--- |
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Once UI Core, Sass, CSS, design token |
| Konten | MDX, next-mdx-remote, gray-matter |
| Backend | Next.js Route Handlers |
| Database | Tidak digunakan saat ini |
| Search/SEO | Metadata Next.js, sitemap, robots, RSS |
| Gambar | Next.js Image, Sharp utilities, Open Graph routes |
| Deploy | Vercel atau platform Node.js yang mendukung Next.js |

## Arsitektur

```text
Browser
  -> Next.js App Router
  -> Komponen React dan Once UI
  -> Konten MDX/konfigurasi TypeScript
  -> Route Handler untuk auth, RSS, dan Open Graph
  -> Aset publik
```

- `src/resources/content.tsx` menjadi sumber konfigurasi profil, halaman, sosial, dan konten ringkas.
- Proyek dan artikel disimpan sebagai file MDX di `src/app/work/projects/` dan `src/app/blog/posts/`.
- Route Handler dipakai untuk fungsi server ringan; tidak ada database permanen.
- Halaman detail menggunakan slug dari nama file MDX melalui utility dan App Router.

## Model Data

Data saat ini adalah file statis dan konfigurasi:

- `Person` — identitas, peran, lokasi, bahasa, avatar, dan email.
- `Social` — tautan profil dan kontak.
- `Home` / `About` — konfigurasi teks dan bagian halaman.
- `Work` — metadata dan isi proyek MDX.
- `Blog` — metadata dan isi artikel MDX.
- `Achievement` dan `Training` — konten halaman yang dikelola dari konfigurasi komponen.

Tidak ada database atau skema migration. Struktur data yang berubah harus direfleksikan pada type di `src/types/` dan pada dokumen ini.

## Struktur Folder

```text
.agent/                 Dokumen khusus proyek
public/                 Aset statis, CV, gambar, dan verifikasi
resize/                 Utility pemrosesan gambar
src/
  app/                  Route, layout, API, dan halaman MDX
  components/           Komponen reusable
  resources/            Konfigurasi konten, tema, font, dan SEO
  types/                Tipe TypeScript aplikasi
  utils/                Utility tanggal dan parsing konten
```

## Menjalankan Secara Lokal

Prasyarat:
- Node.js 20 atau lebih baru
- npm

```bash
npm ci
npm run dev
```

Buka `http://localhost:3000`.

## Environment Variables

Salin `.env.example` menjadi `.env.local` bila proteksi rute diperlukan.

```text
PAGE_ACCESS_PASSWORD=placeholder
```

Jangan commit `.env.local`, token, atau kredensial. Variabel ini hanya dibaca di server.

## Dokumentasi

- [Agent project](./agent.md)
- [Panduan UI](./ui.md)
- [Roadmap](./roadmap.md)

## Roadmap ringkas

- [ ] Audit konten lama dan tautan rusak.
- [ ] Pastikan setiap halaman memiliki metadata dan fallback state.
- [ ] Uji responsivitas pada 360px, 768px, dan 1024px.
- [ ] Periksa seluruh API route dan respons error.
- [ ] Rapikan konsistensi komponen Once UI.
- [ ] Tambah tes terarah untuk parsing konten dan route penting.
- [ ] Jalankan build produksi akhir.
- [ ] Perbarui dokumentasi setelah setiap perubahan fitur.

## Catatan

- Konten utama bersumber dari file MDX dan TypeScript.
- Aset Google dan pihak ketiga perlu dipastikan aksesnya tetap tersedia.
- Jangan mengubah arsitektur MDX atau pola konten tanpa memperbarui seluruh type dan utility terkait.

## Lisensi

Belum ditentukan di luar lisensi template yang tercantum pada file LICENSE.
