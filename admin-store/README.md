# Admin Store - SQLite Management

Sistem dashboard pembelian barang sederhana menggunakan database persistent SQLite3.

## Fitur
- Database menggunakan SQLite3.
- Auto-seed: Sistem otomatis membuat tabel dan mengisi 10 data produk sampel jika database masih kosong.
- CRUD Operations: Bisa melakukan input pembelian dan membatalkan pembelian (update status).

## Cara Menjalankan
1. Masuk ke folder: cd admin-store
2. Install dependencies: npm install
3. Jalankan aplikasi: node server.js
4. Akses melalui browser di http://localhost:5000 (atau port yang Anda tentukan).