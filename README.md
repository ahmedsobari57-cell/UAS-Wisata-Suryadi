# Jelajah Banten - Website Informasi Wisata Daerah

## Identitas
- **Nama / NIM:** (isi nama dan NIM)
- **Nomor absensi:** 25
- **Tema:** Website Informasi Wisata Daerah
- **Mata kuliah:** Pemrograman Web 1 - UAS Paket G, Universitas Pamulang Kampus Serang

## Deskripsi dan Tujuan
Website yang menampilkan destinasi wisata di Banten (lokasi, harga tiket, jam buka, fasilitas) dan memungkinkan pengunjung menyimpan rencana kunjungan sebagai simulasi.

## Fitur Utama
- Halaman utama dengan navigasi dan HTML semantik
- Daftar destinasi dari file JSON (AJAX), dengan pencarian dan filter kategori
- Foto lokal untuk setiap destinasi, dengan kredit sumber foto
- Detail destinasi dengan efek slide
- Formulir rencana kunjungan dengan validasi (nama, email, telepon, tanggal, jumlah)
- Estimasi biaya tiket otomatis
- Tabel rencana kunjungan, hapus data, tersimpan di localStorage
- Tampilan responsif (komputer dan smartphone)

## Teknologi
HTML5, CSS3, JavaScript, jQuery 3.7.1 (CDN), AJAX (`$.ajax`) dengan data JSON.

## Struktur Folder
```
wisata-banten/
├── index.html
├── css/style.css
├── js/script.js
├── data/destinasi.json
├── img/                    # Foto destinasi (.jpg)
└── README.md
```

## Cara Menjalankan
AJAX tidak bisa membaca JSON lewat `file://`. Gunakan salah satu:
1. VS Code + ekstensi **Live Server** > klik kanan `index.html` > Open with Live Server
2. Terminal: `python -m http.server 8000` lalu buka `http://localhost:8000`
3. Publikasikan lewat **GitHub Pages**

## Mengganti Foto Destinasi
Foto disimpan di folder `img/`, sedangkan nama file fotonya diatur dalam `data/destinasi.json` pada properti `gambar`.

1. Salin foto baru (misalnya JPG, PNG, atau WebP) ke folder `img/`.
2. Buka `data/destinasi.json` dengan editor teks.
3. Ubah nilai `gambar` pada destinasi yang ingin diganti, misalnya `"gambar": "img/foto-pantai-baru.jpg"`. Bisa juga memakai URL gambar.
4. Simpan file dan muat ulang halaman. Untuk foto lokal, gunakan jalur relatif seperti contoh.

Jika mengganti foto dengan gambar berlisensi, cantumkan kredit dan lisensinya pada bagian **Kredit foto** di footer `index.html`.

## Kredit Foto
Foto-foto destinasi disimpan di folder proyek, kecuali foto ilustrasi Curug Leuwi Bumi yang memakai URL Unsplash. Sumber, nama kontributor, dan lisensi tiap foto tercantum pada bagian **Kredit foto** di footer situs.

## Tautan
- Website: (isi tautan GitHub Pages)
- Video tutorial: (isi tautan video)

## Screenshot
(tambahkan screenshot desktop dan mobile di folder `img/`, lalu tampilkan di sini)
