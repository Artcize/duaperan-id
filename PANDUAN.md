# Panduan Publish duaperan.id (GitHub + Vercel)

Struktur project (situs statis, tanpa build / tanpa npm):
```
index.html  data.html  feature.html  tentang.html
style.css   script.js  favicon.png
assets/img/ (foto, logo, infografis)
```

## A. Cek di komputer (opsional)
Klik dua kali `index.html`, atau jalankan `npx serve .` di folder ini.

## B. Upload ke GitHub
1. Buat akun di https://github.com lalu klik **New repository**.
2. Nama: `duaperan-id`, pilih **Public**, JANGAN centang README. Klik **Create repository**.
3. **Cara tanpa terminal:** di halaman repo klik **uploading an existing file**, seret SEMUA isi folder (bukan foldernya: `index.html`, `assets`, dst.), tulis pesan commit lalu **Commit changes**.
4. **Cara terminal:**
```
git init
git add .
git commit -m "Rilis pertama duaperan.id"
git branch -M main
git remote add origin https://github.com/USERNAME/duaperan-id.git
git push -u origin main
```

## C. Publish di Vercel
1. Buka https://vercel.com → **Sign Up** → **Continue with GitHub**.
2. **Add New… → Project** → pilih repo `duaperan-id` → **Import**.
3. Framework Preset: **Other**. Build Command, Output Directory, Install Command: kosongkan. Root Directory: `./`.
4. Klik **Deploy**. Tunggu ±30 detik, situs live di `https://duaperan-id.vercel.app`.

## D. Update konten
Edit file di GitHub (ikon pensil) atau `git push` lagi. Vercel otomatis deploy ulang.

## E. Domain sendiri (opsional)
Vercel → Project → **Settings → Domains** → tambahkan domain → ikuti DNS yang ditampilkan.

## F. Ganti link media sosial
Cari `instagram.com/p/` di `index.html`, lalu ganti dengan URL postingan baru.

## G. Autoplay Reels dan Carousel
Lihat `assets/media/PETUNJUK.txt`. Taruh `reels.mp4` dan `carousel/1.jpg, 2.jpg, ...`, lalu push ke GitHub.
