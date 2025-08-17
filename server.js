const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const cors = require('cors');

const app = express();
const server = http.createServer(app);

// Konfigurasi CORS agar bisa diakses dari GitHub Pages
const io = new Server(server, {
  cors: {
    origin: "https://ediamiruddin09-eng.github.io/webpresensi/public/", // Ganti dengan URL GitHub Pages Anda
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// Endpoint Webhook untuk menerima sinyal dari Google Apps Script
app.post('/webhook/sheet-update', (req, res) => {
    console.log('Webhook diterima dari Google Sheets! Memberi tahu semua klien...');
    
    // Meneruskan pesan 'update_data' ke semua klien yang terhubung
    io.emit('update_data', { message: 'Ada data baru!' });
    
    res.status(200).send('Notifikasi diterima.');
});

// Menangani koneksi dari browser
io.on('connection', (socket) => {
    console.log('Pengguna terhubung:', socket.id);
    socket.on('disconnect', () => {
        console.log('Pengguna terputus:', socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server aktif dan berjalan di port ${PORT}`);
});