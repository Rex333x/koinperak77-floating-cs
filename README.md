# koinperak77-floating-cs

File tunggal `floating-cs.js` — widget floating customer service (WhatsApp + Telegram) untuk KOINPERAK77. Tanpa dependensi, tanpa build step.

## Isi repo

```
floating-cs.js   <- satu-satunya file yang diperlukan
README.md        <- opsional
```

## Upload ke GitHub (publik)

### Cara A — lewat web (tanpa git)

1. Buka https://github.com/new
2. **Repository name**: `koinperak77-floating-cs`
3. Pilih **Public** (wajib — jsDelivr hanya membaca repo publik)
4. Jangan centang "Add a README file", klik **Create repository**
5. Di halaman repo kosong, klik **uploading an existing file**
6. Tarik `floating-cs.js` ke sana, klik **Commit changes**
7. (Disarankan) Buat versi: menu **Releases** → **Draft a new release** → Tag `v1` → **Publish release**

### Cara B — lewat git

```bash
cd jsdelivr-repo
git init
git add floating-cs.js README.md
git commit -m "floating cs koinperak77"
git branch -M main
git remote add origin https://github.com/USERNAME/koinperak77-floating-cs.git
git push -u origin main
git tag v1 && git push origin v1
```

## Push + verifikasi satu perintah

Dari folder project (bukan dari dalam `jsdelivr-repo`):

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File jsdelivr-repo\push.ps1 -User USERNAME_GITHUB
```

Skrip akan: set remote `origin`, rename branch ke `main`, push `main` + tag `v1`, lalu polling `https://cdn.jsdelivr.net/gh/USERNAME/koinperak77-floating-cs@v1/floating-cs.js` sampai **HTTP 200** dan SHA256-nya **sama** dengan `floating-cs.js` lokal, kemudian mencetak tag `<script>` siap tempel.

Opsi: `-Tag v2`, `-WaitSeconds 600`, `-Purge` (minta jsDelivr hapus cache), `-SkipPush` (hanya verifikasi).

## URL jsDelivr

Ganti `USERNAME` dengan username GitHub Anda:

```
https://cdn.jsdelivr.net/gh/USERNAME/koinperak77-floating-cs@v1/floating-cs.js
```

Tanpa tag (ikut branch main):

```
https://cdn.jsdelivr.net/gh/USERNAME/koinperak77-floating-cs@main/floating-cs.js
```

## Tag untuk panel

```html
<script src="https://cdn.jsdelivr.net/gh/USERNAME/koinperak77-floating-cs@v1/floating-cs.js"></script>
```

## Mengubah nomor / tampilan

Semua pengaturan ada di blok `var C = {...}` di baris-baris awal `floating-cs.js`:

- `whatsapp` — nomor format `62...`, tanpa `+` dan spasi
- `telegram` — username tanpa `@`
- `message` — teks pesan WhatsApp otomatis
- `bubbleText` — teks bubble yang muncul
- `title` — teks 3D di atas tombol (`''` untuk mematikan)
- `position` — `'right'` atau `'left'`
- `offsetX` / `offsetY` — jarak dari tepi (px)
- `accent`, `ink`, `bone` — warna

Setelah mengubah, commit ulang. Untuk `@main` perubahan muncul setelah cache jsDelivr lewat (beberapa jam); untuk `@v1` buat tag baru (`v2`) dan ganti angka di tag script.
