# Panduan UI/UX Achyar Portfolio

Dokumen ini mengatur tampilan dan pengalaman pengguna khusus portfolio. Baseline universal dan sistem Once UI tetap berlaku.

## 1. Identitas visual

- Gaya: portfolio personal yang minimal, profesional, dan modern.
- Tema default mengikuti preferensi sistem.
- Tema terang dan gelap harus didukung melalui data theme Once UI.
- Warna brand saat ini cyan, aksen red, dan surface translucent.
- Jangan memperkenalkan palet acak atau beberapa aksen besar pada satu layar.

## 2. Tata letak

- Gunakan mobile first.
- Lebar konten mengikuti sistem Once UI (`maxWidth="m"` atau nilai maxWidth yang sesuai).
- Header → konten utama → footer.
- Beranda: hero → featured badge → proyek unggulan → artikel terbaru.
- Halaman detail: judul → metadata ringkas → isi → tautan navigasi atau sharing.
- Jangan membuat halaman melebar secara horizontal.
- Gunakan wrapper scroll untuk tabel atau konten lebar.

## 3. Komponen

Gunakan primitive Once UI sebagai prioritas:

- Layout: `Column`, `Row`, `Grid`, `Flex`.
- Teks: `Heading`, `Text`.
- Aksi: `Button`, `IconButton`, `Badge`.
- Navigasi: `Header`, `Footer`, dan komponen route yang tersedia.
- Jangan menambah `div` jika komponen Once UI dapat menggambarkan struktur.
- Hindari utility noise dan Tailwind.
- SCSS module hanya dipakai jika Once UI props atau inline style tidak mencukupi.

## 4. Tipografi

- Font heading, body, label, dan code dikonfigurasi melalui Next Font.
- Jaga hierarki heading agar satu halaman tidak memiliki terlalu banyak level.
- Teks isi harus mudah dibaca di mobile.
- Gunakan bahasa Indonesia untuk antarmuka dan konten Indonesia.
- Pertahankan nama personal dan istilah teknologi yang konsisten.

## 5. Status wajib

Setiap halaman yang memuat data konten harus mempertimbangkan:

- Loading: skeleton atau indikator ringkas.
- Empty: "belum ada konten" beserta tindakan yang relevan.
- Error: pesan singkat dan aman tanpa stack trace.
- Success: perubahan atau aksi memberikan umpan balik.
- Offline/API gagal: jelaskan bahwa konten tidak dapat dimuat dan beri tombol coba lagi jika tersedia.

## 6. Responsivitas

Periksa hasil pada:

- 360px — perangkat mobile kecil.
- 768px — tablet.
- 1024px — laptop kecil.
- Layar desktop lebar.

Kriteria:

- Tidak ada scroll horizontal.
- Hero dan gambar tetap proporsional.
- Teks tidak terpotong atau menumpuk.
- Navigasi mudah dijangkau.
- Area sentuh minimal 40px.

## 7. Aksesibilitas

- Gunakan elemen semantik dan komponen Once UI yang tepat.
- Tombol memiliki label atau `aria-label`.
- Ikon dekoratif disembunyikan dari screen reader.
- Urutan tab harus logis.
- Fokus keyboard harus terlihat.
- Jangan mengandalkan warna untuk menyampaikan status.
- Gambar bermakna memiliki teks `alt`.
- Jangan menonaktifkan zoom viewport.
- Pesan error dikaitkan ke field atau diumumkan secara tepat.

## 8. Gerak dan performa

- Gunakan reveal dan transisi Once UI yang sudah tersedia.
- Durasi gerak harus singkat dan tidak menggeser layout secara tak perlu.
- Hormati `prefers-reduced-motion`.
- Hindari parallax, blur besar, dan animasi tak berujung.
- Gunakan lazy loading untuk gambar non-prioritas.
- Pastikan hero dan gambar utama memiliki dimensi yang stabil.
- Hindari menambah library animasi atau icon raksasa.

## 9. Konten dan visual

- Format tanggal, angka, dan mata uang memakai locale yang konsisten.
- Judul dan tombol menggunakan kata kerja yang jelas.
- Hindari teks panggung atau placeholder aktif di produksi.
- Gambar harus relevan, ringan, dan memiliki rasio tetap.
- MDX tidak boleh menyisipkan markup atau script yang tidak perlu.
- Aset eksternal harus memiliki fallback bila gagal dimuat.

## 10. Checklist sebelum selesai

- [ ] Terlihat benar pada 360px, 768px, dan 1024px.
- [ ] Tidak ada scroll horizontal.
- [ ] Loading, empty, error, dan success state sudah dipertimbangkan.
- [ ] Tema terang dan gelap tidak merusak kontras.
- [ ] Semua kontrol dapat dioperasikan keyboard.
- [ ] Area sentuh minimal 40px.
- [ ] Tidak ada console error.
- [ ] Tidak ada request gagal yang tidak ditangani.
- [ ] Aksi destruktif memiliki konfirmasi jika ditambahkan.
