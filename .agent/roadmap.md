# Roadmap & Checklist Achyar Portfolio

Roadmap ini melacak pemeliharaan dan pengembangan situs portfolio tanpa mengubah pola konten atau stack yang sudah berjalan.

## Status proyek saat ini

Proyek berada di Fase 1: pemeliharaan dan penyelarasan dokumentasi.

- [x] Dokumen universal dibaca.
- [x] Struktur proyek diperiksa.
- [x] README proyek disusun ulang di `.agent/`.
- [x] `roadmap.md` dibuat.
- [x] `ui.md` dibuat.
- [x] `agent.md` dibuat.
- [ ] Keputusan peningkatan fitur P1 diprioritaskan.
- [ ] Audit visual dan teknis menyeluruh dijalankan.

## Alur kerja yang ingin dicapai

1. Pengunjung membuka beranda.
2. Profil, status, dan karya unggulan ditampilkan dengan jelas.
3. Pengunjung menelusuri halaman tentang, proyek, blog, pencapaian, atau pelatihan.
4. Sistem memuat konten MDX dan metadata yang cocok.
5. Pengunjung membaca konten dan dapat membagikannya.
6. Search engine menerima metadata, robots, sitemap, dan RSS.

Jika salah satu langkah belum jalan, aplikasi belum terasa nyata.

## Fase 1: Dokumentasi dan konfigurasi awal

- [x] Pastikan stack dan struktur aktual tercatat.
- [x] Catat sumber konten, route, API, dan environment variable.
- [ ] Buat `.env.example` yang akurat jika belum ada.
- [ ] Catat prosedur deploy dan domain produksi.
- [ ] Pindahkan aturan spesifik proyek ke `.agent/agent.md`.

## Fase 2: Konten dan aset

- [ ] Audit semua tautan internal dan eksternal.
- [ ] Pastikan seluruh gambar memiliki fallback dan ukuran yang sesuai.
- [ ] Periksa CV, sertifikat, diploma, avatar, dan aset Open Graph.
- [ ] Pastikan setiap proyek dan artikel memiliki title, deskripsi, tanggal, dan thumbnail.
- [ ] Hapus atau tandai konten lama yang tidak lagi relevan.

## Fase 3: Backend dan integrasi

- [ ] Uji `POST /api/authenticate`.
- [ ] Uji `GET /api/check-auth`.
- [ ] Pastikan password hanya dibaca dari environment variable.
- [ ] Uji route OG fetch, generate, dan proxy terhadap payload normal serta error.
- [ ] Uji `/api/rss`, `/robots.txt`, dan `/sitemap.xml`.
- [ ] Pastikan seluruh error API tidak mengembalikan stack trace atau secret.

## Fase 4: Frontend dan tampilan

- [ ] Samakan pola komponen dengan Once UI.
- [ ] Pastikan beranda, about, work, blog, achievement, dan training konsisten.
- [ ] Periksa loading, empty, dan error state pada konten dinamis.
- [ ] Pastikan gambar tidak menyebabkan layout shift.
- [ ] Periksa navigasi keyboard dan fokus.
- [ ] Uji tema terang dan gelap.

## Fase 5: SEO dan berbagi

- [ ] Validasi metadata halaman utama dan halaman dinamis.
- [ ] Pastikan canonical URL dan base URL konsisten.
- [ ] Uji gambar Open Graph pada beberapa link.
- [ ] Periksa sitemap mencakup seluruh slug MDX.
- [ ] Pastikan RSS menghasilkan data yang valid.

## Fase 6: Pengujian dan verifikasi

- [ ] Tambah tes parsing MDX dan metadata.
- [ ] Jalankan test terarah untuk slug proyek dan blog.
- [ ] Jalankan lint atau formatter yang tersedia.
- [ ] Jalankan production build.
- [ ] Periksa desktop, tablet, dan mobile secara nyata.
- [ ] Bersihkan proses dev server setelah verifikasi selesai.

## Fase 7: Deploy

- [ ] Konfirmasi environment variable produksi.
- [ ] Jalankan build produksi.
- [ ] Verifikasi route dinamis dan aset statis.
- [ ] Verifikasi domain, metadata, dan Open Graph.
- [ ] Catat hasil deploy beserta perubahan dampak.

## Prioritas

| Prioritas | Cakupan |
| :--- | :--- |
| P0 | Konten rusak, route gagal, secret terpublikasi, build gagal |
| P1 | Aksesibilitas, responsivitas, SEO, error state, tautan rusak |
| P2 | Polishing visual, optimasi gambar, peningkatan newsletter |

## Tugas berikutnya

- [ ] Pilih satu item P0 atau P1 sebagai pekerjaan berikutnya.
- [ ] Buat asumsi dan batas perubahan sebelum implementasi.
- [ ] Jalankan verifikasi terarah setelah perubahan.
