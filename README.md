<div align="center">
  <img src="logo.svg" width="68" alt="Logo Klikbooth">
  <h1>Klikbooth</h1>
  <p>Studio photobooth langsung di browser, untuk HP dan desktop.</p>
  <p><strong><a href="https://tegarrianto.github.io/klikbooth/">Buka Klikbooth</a></strong> · <a href="https://github.com/tegarrianto">@tegarrianto</a></p>
</div>

## Coba sesi pertamamu

1. Pilih satu dari enam tata letak, mulai dari satu foto sampai enam foto.
2. Buka kamera atau ambil foto dari galeri. Setel timer dan ikuti ide pose di layar.
3. Ketuk satu foto untuk memotong, mengganti, memutar atau menukar posisinya.
4. Gunakan tab **Desain** untuk membuat bingkai sendiri. Simpan desain ke **Koleksi** jika ingin memakainya lagi.
5. Unduh PNG atau JPG, cetak, atau bagikan hasil lewat aplikasi yang didukung perangkat.

## Fitur editor

| Alat | Pilihan |
| --- | --- |
| Bingkai | 24 tema, termasuk Daydream, Film Roll, Birthday dan Retro |
| Desain | 14 motif, warna solid dan gradasi, jarak foto, tepi, sudut serta tanggal |
| Stiker | 24 aksesori, kontrol posisi, ukuran, rotasi, duplikasi dan urutan lapisan |
| Teks | Judul bingkai, teks bebas, empat gaya huruf, warna dan garis luar |
| Filter | Sembilan pilihan tampilan termasuk Normal dan pengaturan kecerahan |

## Privasi dan penyimpanan

Klikbooth memproses foto di perangkat menggunakan Canvas. Aplikasi tidak mengirim foto ke server. Unduh hasil sebelum menutup atau memuat ulang halaman. Koleksi desain tersimpan di browser yang sama.

**Bagikan desain** membuat link yang memuat pengaturan, stiker dan teks. Siapa pun yang memiliki link bisa membaca teks tersebut dan memakai desain dengan foto sendiri. **Bagikan foto** mengirim gambar jadi lewat menu berbagi perangkat jika tersedia.

## Menjalankan proyek

HTML, CSS, dan JavaScript tanpa proses build. Dari folder proyek GitHub, jalankan perintah berikut.

```sh
python3 -m http.server 8000
```

Buka http://localhost:8000. Kamera membutuhkan izin browser dan HTTPS atau localhost. Untuk GitHub Pages, pilih cabang main dan folder root.

- **app.js** menangani kamera, input foto, editor dan ekspor.
- **art.js** menggambar bingkai dan aksesori.
- **studio.js** mengatur desain, lapisan, koleksi dan link berbagi.
- **style.css** mengatur tampilan responsif dan cetak.

DM Sans dan Caveat digunakan sesuai SIL Open Font License yang disertakan dalam repositori. Foto contoh dibuat dengan AI untuk demonstrasi.
