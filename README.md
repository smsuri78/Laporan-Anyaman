# 🧺 Laporan Anyaman

Aplikasi Android offline untuk mencatat produksi, stok produk, penjualan/pengiriman, dan laporan sederhana usaha anyaman.

![Laporan Anyaman](assets/poster-laporan-anyaman.png)

## Fitur awal
- Dashboard ringkasan produksi, stok, dan pemasukan.
- Catatan produksi per pengrajin.
- Stok produk jadi dan penambahan stok manual.
- Penjualan dengan pengurangan stok otomatis.
- Rekap bulanan, cetak/simpan PDF, ekspor CSV.
- Backup dan pemulihan data JSON.
- Penyimpanan lokal pada perangkat (offline).

## Struktur repository
```text
Laporan-Anyaman/
├── .github/workflows/build-apk.yml
├── assets/poster-laporan-anyaman.png
├── www/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── capacitor.config.json
├── package.json
├── PROMPT-PEMBUATAN-APK.txt
└── README.md
```

## Cara memasukkan ke GitHub lewat HP
1. Unduh dan ekstrak ZIP proyek ini.
2. Buka repository GitHub yang ingin digunakan.
3. Pilih **Add file → Upload files**.
4. Unggah isi folder proyek (bukan folder ZIP-nya). Pastikan folder `.github/workflows` ikut terunggah.
5. Commit perubahan ke branch `main`.

## Membuat APK
1. Buka tab **Actions** di repository.
2. Pilih workflow **Build Laporan Anyaman APK**.
3. Tekan **Run workflow** jika belum berjalan otomatis.
4. Tunggu sampai proses selesai dengan tanda centang hijau.
5. Buka hasil workflow dan unduh artifact **Laporan-Anyaman-APK**.
6. Ekstrak ZIP artifact, lalu pasang `app-debug.apk` di HP Android. Izinkan pemasangan dari sumber yang Anda pilih bila Android memintanya.

## Catatan penting
- Proyek ini adalah source project untuk dibangun melalui GitHub Actions, bukan file APK yang sudah dikompilasi.
- Data disimpan di browser/WebView lokal perangkat. Gunakan menu **Laporan → Ekspor backup** secara berkala.
- Versi awal mencatat stok produk jadi. Modul stok bahan baku terpisah dan pengelolaan utang/piutang yang lebih rinci dapat ditambahkan pada pengembangan berikutnya.
- Sebelum digunakan untuk pembukuan usaha sungguhan, uji semua alur dan simpan backup data.
