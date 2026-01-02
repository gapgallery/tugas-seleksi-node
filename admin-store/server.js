const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const PORT = 5000; 

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true })); 

// Database Setup
const db = new sqlite3.Database('./store.db');

db.serialize(() => {
    // Buat Tabel kalau belum ada
    db.run("CREATE TABLE IF NOT EXISTS produk (id INTEGER PRIMARY KEY, nama TEXT, harga REAL)");
    db.run("CREATE TABLE IF NOT EXISTS pembelian (id INTEGER PRIMARY KEY AUTOINCREMENT, produk_id INTEGER, jumlah INTEGER, status TEXT, FOREIGN KEY(produk_id) REFERENCES produk(id))");

    // Isi 10 Produk Sample kalau masih kosong
    db.get("SELECT count(*) as count FROM produk", (err, row) => {
        if (row && row.count === 0) {
            const stmt = db.prepare("INSERT INTO produk (nama, harga) VALUES (?, ?)");
            for (let i = 1; i <= 10; i++) {
                stmt.run(`Laptop Gaming v.${i}`, 10000000 + (i * 500000));
            }
            stmt.finalize();
            console.log("✅ 10 Produk sample berhasil ditambah.");
        }
    });
});

// Route Utama: Nampilin Produk & Riwayat
app.get('/', (req, res) => {
    const query = `
        SELECT p.id, p.nama, p.harga, b.id as beli_id, b.jumlah, b.status 
        FROM produk p 
        LEFT JOIN pembelian b ON p.id = b.produk_id
    `;
    db.all(query, (err, data) => {
        if (err) return res.send("Error Database!");
        res.render('index', { data });
    });
});

// Input Pembelian
app.post('/beli', (req, res) => {
    const { produk_id, jumlah } = req.body;
    db.run("INSERT INTO pembelian (produk_id, jumlah, status) VALUES (?, ?, 'PENDING')", [produk_id, jumlah], (err) => {
        if (err) console.log(err);
        res.redirect('/');
    });
});

// Cancel Pembelian
app.post('/cancel/:id', (req, res) => {
    const beli_id = req.params.id;
    db.run("UPDATE pembelian SET status = 'CANCELLED' WHERE id = ?", [beli_id], (err) => {
        res.redirect('/');
    });
});

app.listen(PORT, () => console.log(`Admin Store running on http://localhost:${PORT}`));