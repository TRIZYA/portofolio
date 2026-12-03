# Aturan Agent Achyar Portfolio

Ikuti aturan dasar di `../.universal/UNIVERSAL_AGENTS.md`; dokumen ini hanya berisi aturan khusus proyek.

## 1. Tujuan proyek

Mengembangkan dan memelihara portfolio pribadi Dimas Achyar Trizyaputra sebagai situs Next.js yang cepat, responsif, mudah dipelihara, dan berfokus pada karya serta konten.

## 2. Stack aktif

- Next.js 16 App Router
- React 19
- TypeScript
- Once UI Core
- Sass dan CSS
- MDX
- next-mdx-remote
- gray-matter
- Next.js Route Handlers

Jangan mengganti stack atau menambah library UI, state, atau framework baru tanpa kebutuhan yang jelas dan persetujuan.

## 3. Sumber kebenaran konten

- Profil, sosial, halaman home, dan about: `src/resources/content.tsx`
- Tema, route, font, efek, dan SEO config: `src/resources/once-ui.config.ts`
- Blog: `src/app/blog/posts/*.mdx`
- Proyek: `src/app/work/projects/*.mdx`
- Tipe konten: `src/types/`
- Komponen shared: `src/components/`

Perubahan struktur data harus memperbarui type, utility, komponen, dan dokumentasi terkait.

## 4. Pola implementasi

- Gunakan App Router dan server component bila tidak perlu interaktivitas.
- Pisahkan komponen page, reusable component, resource config, dan utility.
- Hindari logika pengambilan konten duplikat.
- Gunakan alias `@/*` untuk impor dari `src/*`.
- Gunakan primitive Once UI sebelum menambah elemen atau CSS.
- Gunakan SCSS module hanya untuk perilaku yang tidak bisa ditangani props/style Once UI.
- Jangan mengedit direktori generated seperti `.next/` atau `node_modules/`.

## 5. Konten MDX

- Setiap slug MDX harus memiliki metadata yang dibaca utility proyek.
- Jangan mengganti format frontmatter tanpa memeriksa parser dan halaman detail.
- Aset gambar gunakan path `/images/...` dan pastikan file benar-benar tersedia.
- Jangan menambahkan script atau komponen berbahaya ke MDX.

## 6. API dan autentikasi

Route server aktif:

- `src/app/api/authenticate/route.ts`
- `src/app/api/check-auth/route.ts`
- `src/app/api/og/fetch/route.ts`
- `src/app/api/og/generate/route.tsx`
- `src/app/api/og/proxy/route.ts`
- `src/app/api/rss/route.ts`

Aturan:

- Validasi request dan Content-Type sebelum memproses.
- Jangan membocorkan stack trace atau secret.
- Jangan mengubah kontrak route tanpa memeriksa pemanggilnya.
- `PAGE_ACCESS_PASSWORD` hanya dibaca oleh server.
- Ubah protected routes hanya melalui `once-ui.config.ts` dan dengan persetujuan.

## 7. Database

Proyek tidak menggunakan database permanen saat ini. Konten disimpan sebagai MDX dan konfigurasi TypeScript. `database_schema.md` tidak dibuat karena tidak ada data yang disimpan oleh aplikasi.

## 8. Perintah proyek

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run biome-write
npm run resize:images
```

Gunakan lint atau tes terarah untuk perubahan kecil. Gunakan production build pada tahap akhir atau saat masalah hanya terjadi pada build.

## 9. Proses perubahan

1. Inspect dokumen dan kode terkait.
2. Tulis rencana singkat untuk perubahan non-trivial.
3. Implementasi kecil dan terarah.
4. Jalankan lint/test/build yang sesuai.
5. Periksa preview nyata bila UI berubah.
6. Perbarui `.agent/` jika fitur atau struktur berubah.
7. Laporkan perubahan, verifikasi, dan dampak sumber daya.

## 10. Larangan khusus proyek

- Jangan mengubah base URL produksi tanpa persetujuan.
- Jangan mengubah protected route atau cookie auth tanpa review keamanan.
- Jangan mengirim data sensitif ke API pihak ketiga.
- Jangan menambah dependensi besar untuk kebutuhan visual kecil.
- Jangan commit `.env`, password, atau credential.
- Jangan menghapus proyek atau artikel tanpa persetujuan.
- Jangan menjalankan build berulang untuk edit kecil.
