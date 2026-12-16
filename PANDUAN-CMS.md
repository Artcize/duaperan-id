# Panduan CMS duaperan.id (edit berita lewat website)

Editor membuka `https://SITUS-ANDA/admin`, login dengan GitHub, lalu mengedit berita lewat formulir.
Simpan (Publish) otomatis masuk ke GitHub dan Vercel men-deploy ulang sekitar 30-60 detik.
Hanya akun GitHub yang Anda beri akses Write ke repo yang bisa menyimpan perubahan.

## 1. Upload project ke GitHub (ganti isi repo lama)
Hapus file lama di repo `duaperan-id`, lalu upload SEMUA isi folder ini (kecuali `node_modules` dan `_site`, yang memang tidak ada di zip).
Pastikan folder `api`, `src`, `package.json`, `vercel.json` ikut terupload.

## 2. Atur Vercel
Project Settings → General:
- Framework Preset: **Other**
- Build Command: `npm run build` (sudah ada di vercel.json)
- Output Directory: `_site`
Lalu Deploy ulang. Situs harus tampil seperti sebelumnya.

## 3. Buat GitHub OAuth App (sekali saja, ±2 menit)
1. GitHub → foto profil → Settings → Developer settings → OAuth Apps → **New OAuth App**.
2. Application name: `duaperan.id CMS`
3. Homepage URL: `https://SITUS-ANDA.vercel.app`
4. Authorization callback URL: `https://SITUS-ANDA.vercel.app/api/callback`
5. Klik **Register application**, salin **Client ID**, lalu **Generate a new client secret** dan salin secret-nya.

## 4. Isi Environment Variables di Vercel
Project → Settings → Environment Variables (centang Production, Preview, Development):
| Nama | Isi |
|---|---|
| `GITHUB_CLIENT_ID` | Client ID dari langkah 3 |
| `GITHUB_CLIENT_SECRET` | Client secret dari langkah 3 |
| `ALLOWED_GITHUB_USERS` | (opsional) username GitHub editor, pisahkan koma, mis. `budi,siti` |

Setelah itu **Redeploy** (Deployments → titik tiga → Redeploy).

Jika login gagal karena nama repo atau alamat situs salah, tambahkan juga:
`CMS_REPO` = `username/duaperan-id` dan `CMS_BASE_URL` = `https://SITUS-ANDA.vercel.app` (atau domain Anda), lalu redeploy.
Memakai domain sendiri? Ubah Homepage URL dan callback di OAuth App ke domain itu.

## 5. Undang editor
Repo GitHub → Settings → Collaborators → **Add people** → pilih role **Write**.
Editor menerima undangan lewat email/GitHub. Cabut akses dengan menghapusnya dari daftar yang sama.

## 6. Cara editor bekerja
1. Buka `/admin` → **Sign In with GitHub**.
2. **Artikel Berita** → pilih artikel atau **New Artikel**.
3. Isi data atas (judul, kategori, tanggal, ringkasan, foto sampul).
4. "Isi artikel" tersusun dari blok. Tambah blok: paragraf, judul bagian, kutipan, foto, infografis, **kartu grafik**, dua grafik kolom, kelebihan dan kekurangan, kesimpulan. Blok bisa digeser untuk mengubah urutan.
5. **Publish** → Publish now. Tunggu ±1 menit lalu refresh website.

Tips:
- Kategori menentukan tempat tampil di beranda: beranda menampilkan artikel **terbaru** dari kategori Data dan Feature. Artikel lain masuk ke "Artikel lainnya".
- Matikan "Terbitkan di website" untuk menyimpan draf.
- Grafik batang: "Panjang batang" 0-100 (isi 100 untuk yang terbesar, lainnya sebanding).
- Tabel: tulis `✓` untuk tanda centang, `**teks**` untuk tebal.
- Bagian **Pengaturan Situs** mengubah link Reels/Carousel, footer, dan halaman Tentang. Upload video mp4 (maks. ±25 MB) dan minimal 2 gambar slide di sana untuk autoplay.

## 7. Catatan
- Antarmuka admin berbahasa Inggris (Sveltia CMS belum punya bahasa Indonesia); label kolom sudah Indonesia.
- Mencoba di komputer: `npm install` lalu `npm start` (situs di http://localhost:8080).
- Jangan bagikan Client Secret. Jika bocor, buat secret baru di OAuth App dan perbarui di Vercel.
