<div align="center">
  <img src="logo.svg" width="68" alt="Logo Klikbooth">
  <h1>Klikbooth v3</h1>
  <p>Studio foto, Live GIF dan Boomerang di browser HP dan desktop.</p>
  <p><strong><a href="https://tegarrianto.github.io/klikbooth/">Buka Klikbooth</a></strong> · <a href="https://github.com/tegarrianto">@tegarrianto</a></p>
</div>

## Coba sesi pertamamu

1. Pilih satu dari enam tata letak, mulai dari satu foto sampai enam foto.
2. Buka kamera atau ambil foto dari galeri. Setel timer dan ikuti ide pose di layar.
3. Ketuk satu foto untuk memotong, mengganti, memutar atau menukar posisinya.
4. Gunakan tab **Desain** untuk membuat bingkai sendiri. Simpan desain ke **Koleksi** jika ingin memakainya lagi.
5. Unduh PNG atau JPG, cetak, atau bagikan hasil lewat aplikasi yang didukung perangkat.

## Mode animasi

Pilih **Live GIF** untuk mengulang urutan gambar atau **Boomerang** untuk memutarnya maju dan mundur. Gunakan foto yang ada, pilih 2–20 gambar dari galeri atau rekam selama dua detik. Atur kecepatan dari 0,5× sampai 2×, lalu pilih **Unduh GIF**. Animasi memakai satu kotak foto dan tidak menyertakan audio.

## Fitur editor

| Alat | Pilihan |
| --- | --- |
| Bingkai | 72 bingkai dalam 12 koleksi, dengan galeri, pencarian dan favorit |
| Desain | 29 motif, enam bentuk foto, warna solid dan gradasi, jarak foto, tepi, sudut serta tanggal |
| Stiker | 164 stiker dan aksesori, pencarian, kontrol posisi, ukuran, rotasi, duplikasi dan urutan lapisan |
| Teks | Judul bingkai, teks bebas, empat gaya huruf, warna dan garis luar |
| Filter | Sembilan pilihan tampilan termasuk Normal serta pengaturan kecerahan dan Beauty |

## Aksesori otomatis

Di tab **Stiker**, pilih **Pasang otomatis di wajah**. Pilih satu foto atau semua foto, lalu pilih aksesori. Setiap hasil deteksi menjadi lapisan yang bisa dipindah, diubah ukurannya atau dihapus. Untuk efek saat merekam, pilih aksesori di jendela kamera. Pencahayaan, sudut wajah, dan kinerja perangkat memengaruhi hasil. Gunakan penempatan manual jika wajah belum terbaca.

## Privasi dan penyimpanan

Klikbooth memproses foto di perangkat menggunakan Canvas. Aplikasi tidak mengirim foto ke server. Unduh hasil sebelum menutup atau memuat ulang halaman. Koleksi desain dan daftar favorit tersimpan di browser yang sama. Deteksi wajah memakai posisi mata tanpa membuat profil identitas.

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

- **booth.js** mengelola pemutaran, efek wajah, galeri dan mode rekam.
- **packs.js** mendefinisikan tema, bentuk dan ilustrasi.
- **gif-worker.js** memproses animasi di Web Worker.

## Kredit

- [face-api.js 0.22.2](https://github.com/justadudewhohacks/face-api.js) dengan Tiny Face Detector dan Face Landmark 68 Tiny untuk penempatan aksesori. Lisensi MIT disertakan.
- [gifenc 1.0.3](https://github.com/mattdesl/gifenc) untuk enkode GIF. Lisensi MIT disertakan.
- [Twemoji 16.0.1](https://github.com/jdecked/twemoji/tree/v16.0.1) oleh Twitter, Inc. dan kontributor, berlisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ilustrasi dipilih, disesuaikan ukurannya dan diberi garis tepi.
- DM Sans dan Caveat digunakan sesuai SIL Open Font License yang disertakan dalam repositori. Foto contoh dibuat dengan AI untuk demonstrasi.
