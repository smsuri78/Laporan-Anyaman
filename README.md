# Laporan Anyaman Rotan

Aplikasi pencatatan produksi anyaman rotan untuk Android. Data disimpan lokal pada perangkat (localStorage), sehingga fitur pencatatan dapat digunakan tanpa internet setelah aplikasi terpasang.

## Fitur
- Catat tanggal, pengrajin, jenis anyaman, jumlah diterima dan selesai.
- Hitung sisa pekerjaan dan estimasi upah berdasarkan jumlah selesai.
- Ringkasan total produksi.
- Cari riwayat, hapus catatan, ekspor CSV.
- Bagikan rekap melalui WhatsApp dan cetak.
- Proyek Android dibangun otomatis melalui GitHub Actions.

## Cara mendapatkan APK dari GitHub
1. Unggah seluruh isi folder proyek ini ke repository GitHub, bukan hanya file ZIP-nya.
2. Pastikan folder `.github/workflows` ikut terunggah.
3. Buka tab **Actions** pada repository.
4. Pilih workflow **Build APK Android**.
5. Tekan **Run workflow** (atau tunggu proses build setelah push).
6. Setelah status hijau, buka hasil run dan unduh artifact **Laporan-Anyaman-APK**.
7. Ekstrak ZIP artifact, lalu instal `app-debug.apk` di HP Android. Izinkan instalasi dari sumber tersebut bila Android memintanya.

## Catatan penting
- APK yang dihasilkan adalah APK debug untuk instalasi dan uji coba, belum APK rilis Play Store.
- Data tersimpan di perangkat/browser aplikasi. Jangan hapus data aplikasi jika ingin mempertahankan catatan. Ekspor CSV secara berkala sebagai cadangan.
- Fitur WhatsApp membutuhkan internet saat membuka WhatsApp.
- Jika repository memakai branch selain `utama` atau `main`, sesuaikan daftar branch pada file `.github/workflows/build-apk.yml`.
- File prompt bukan kode aplikasi; `PROMPT-PEMBUATAN-APK.txt` hanya berisi instruksi pengembangan.

## Struktur proyek
```text
Laporan-Anyaman-APK/
├── .github/workflows/build-apk.yml
├── www/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   ├── manifest.webmanifest
│   └── sw.js
├── package.json
├── capacitor.config.json
└── README.md
```
