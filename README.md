<div align="center">
  <img src="logo.svg" width="68" alt="Logo Kedipita">
  <h1>Kedipita</h1>
  <p>Studio foto, Live GIF dan Boomerang di browser HP dan desktop.</p>
  <p><strong><a href="https://tegarrianto.github.io/klikbooth/">Buka Kedipita</a></strong> · <a href="https://github.com/tegarrianto">@tegarrianto</a></p>
</div>

[![Kedipita dengan potongan huruf majalah](kedipita-majalah.png)](https://tegarrianto.github.io/klikbooth/?koleksi=kolase&gaya=majalah)

Nama Kedipita memadukan kedip mata dan pita foto. Studio terbuka dengan bingkai kosong. Ketuk tanda tambah di salah satu slot untuk memilih foto atau gunakan tombol kamera. Koleksi **Pixel Arcade** berisi Berry Cat, Star Quest, Froggy, Cloud Nine, 1UP, dan Moon Bunny. Ikon bulan mengganti suasana studio antara Senja, Siang, dan Malam. Pilihan ini tersimpan di browser dan tidak ikut tercetak. Alamat lama tetap aktif agar tautan desain yang sudah dibagikan tetap bisa dibuka.

## Kedipita v13 · Memoryverse

Pilih salah satu dari 60 bingkai baru untuk mulai menyusun foto. Setiap koleksi punya enam desain.

- [Retro Desktop](https://tegarrianto.github.io/klikbooth/?koleksi=retro) menampilkan Paint, hewan pixel dan pop-up dengan pesan yang bisa diedit.
- [Love Archive](https://tegarrianto.github.io/klikbooth/?koleksi=love), [Coffee Date](https://tegarrianto.github.io/klikbooth/?koleksi=coffee), [Burgundy Letters](https://tegarrianto.github.io/klikbooth/?koleksi=surat) dan [Our Little World](https://tegarrianto.github.io/klikbooth/?koleksi=dunia) untuk jurnal berdua.
- [City Memories](https://tegarrianto.github.io/klikbooth/?koleksi=city), [Photo Dump](https://tegarrianto.github.io/klikbooth/?koleksi=dump) dan [Denim Pocket](https://tegarrianto.github.io/klikbooth/?koleksi=denim) untuk tiket, potongan film dan foto yang diselipkan di kantong.
- [Digicam Diary](https://tegarrianto.github.io/klikbooth/?koleksi=digicam) punya sepuluh model kamera. [Receipt & Garden](https://tegarrianto.github.io/klikbooth/?koleksi=receipt) termasuk Cherry Picnic dan [Lazy Cat Garden](https://tegarrianto.github.io/klikbooth/?koleksi=garden).

Di **Kanvas bebas**, coba 30 tekstur, unggah latar sendiri atau tambahkan stiker foto. Ketuk foto untuk mengatur ukuran, rotasi, bayangan dan potongan. Di **Lapisan**, ubah urutan dan kunci posisi sebelum mengacak komposisi. Koleksi ini menambahkan 150 stiker realistis dan 20 font. **Widget musik** memiliki 15 gaya visual tanpa audio. Isikan judul lagu, artis dan lirik sendiri.

Gunakan **Draf** untuk menyimpan media pribadi di browser. Tautan publik memuat teks, tata letak dan dekorasi tanpa foto, latar unggahan maupun stiker buatan dari foto. Unduh PNG atau JPG untuk menyimpan hasil lengkap.

## Kedipita v12 · Scrapbook dan statistik

Ada 24 bingkai scrapbook baru dan 36 stiker vektor buatan Kedipita. Ketuk koleksi untuk langsung mencobanya.

- [Kartu Pos](https://tegarrianto.github.io/klikbooth/?koleksi=pos) memadukan prangko, garis rute, dan sobekan tiket.
- [Piknik](https://tegarrianto.github.io/klikbooth/?koleksi=piknik) berisi camilan, motif kotak, dan kertas catatan.
- [Teman Mini](https://tegarrianto.github.io/klikbooth/?koleksi=gemas) menghadirkan kelinci, kucing, dan teman-temannya di atas kertas berenda.
- [Mimpi](https://tegarrianto.github.io/klikbooth/?koleksi=mimpi) memakai ornamen gantung dan lintasan bintang.

Ketuk **Padu padan** untuk menambahkan kartu musik atau mengganti posisi foto. Stiker Rekam kini memakai huruf vektor sehingga titik REC selalu terpisah dari teks, termasuk pada desain lama.

### Laporan pemilik

[Dashboard admin](https://kedipita-admin.workspace-te-8871.chatgpt.site/) meminta login akun ChatGPT pemilik. Pilih tanggal, metrik, dan interval grafik atau tekan **Ekspor Excel** untuk mengunduh laporan 12 lembar. Dashboard menyegarkan angka setiap menit. Laporan dimulai sejak v12 dengan waktu WIB dan awal minggu Senin.

- Kunjungan dihitung tiap halaman studio dimuat dan terlihat. Pengunjung unik menggunakan ID acak per browser dalam rentang laporan. Online menghitung browser studio yang aktif selama dua menit terakhir.
- Negara merupakan perkiraan jaringan. Kategori sumber memakai domain pengarah atau utm_source seperti [Instagram](https://tegarrianto.github.io/klikbooth/?utm_source=instagram) dan [WhatsApp](https://tegarrianto.github.io/klikbooth/?utm_source=whatsapp). Sumber yang disembunyikan bisa muncul sebagai langsung.
- Aktivitas meliputi jepretan kamera, klik unduh, pemilihan bingkai, stiker yang ditambahkan, dan pemakaian fitur. Tabel link membedakan pembuatan link publik, pembukaan halaman yang terlihat, dan keberhasilan memuat desain di studio. Angka ini tidak memastikan pesan terkirim atau file selesai disimpan.
- **Privasi statistik** di bagian bawah studio dapat mematikan pengukuran pada browser tersebut. Studio dan halaman preview menghormati GPC dan Do Not Track. Browser yang memblokir statistik serta pemakaian offline bisa membuat hitungan lebih rendah. Statistik tidak memuat foto, rekaman, judul, lirik, atau isi teks pengguna. Pembuatan link publik tetap menyimpan template dan kartunya, terpisah dari pengukuran studio.

Kode statistik publik ada di `stats.js` dan `preview-worker.mjs`. Worker memakai D1 dengan binding `DB` dan migrasi `metrics.sql`. Worker privat `admin-worker.mjs` harus berada di balik login khusus pemilik untuk seluruh rute termasuk `/report`. Kedua Worker menggunakan secret server `KEDIPITA_STATS_KEY`. Jangan masukkan nilai secret ke repo atau bundle klien. Kode dashboard di repo tidak memuat data laporan.

## Kedipita v11 · Preview per desain

Pilih **Desain → Bagikan** atau **Koleksi → Bagikan desain** untuk melihat kartu 1200 × 630. Ketuk **Buat link dengan preview** untuk menyimpan salinan publik judul, gaya huruf, susunan foto, stiker, kartu musik, dan bingkai. Bagikan link yang muncul. Penerima dapat menekan **Pakai desain ini** untuk membukanya di editor dengan foto sendiri. Perubahan berikutnya tidak mengubah link yang sudah dibuat.

- Gambar kartu dirender ulang dari template kosong. Foto, potongan foto, dan rekaman kamera tetap di perangkat.
- Siapa pun yang punya link dapat melihat dan menyalin desain beserta teksnya. Gunakan **Kelola link** di browser asal untuk menonaktifkan link. Menghapus data browser juga menghapus akses pengelolaan, tetapi tidak menghapus link publik. Salinan atau cache milik aplikasi chat dapat bertahan sesudah link dinonaktifkan.
- **Link tanpa preview khusus** menyimpan data template di bagian akhir URL, seperti versi sebelumnya. Pilihan ini juga bisa dipakai saat offline. **Unduh kartu** menghasilkan file JPEG tanpa mengunggah desain.
- **Salin link aplikasi** tetap memakai sampul Kedipita. Untuk menampilkan kartu unik, gunakan link desain baru. Kemunculan dan pemotongan gambar bergantung pada aplikasi penerima.

Editor berjalan di GitHub Pages. Layanan preview menggunakan Worker terpisah dengan penyimpanan R2 bernama `BUCKET`. Kode server ada di `preview-worker.mjs` dan kode klien di `share.js`. Server menampilkan Open Graph, Twitter Card, dan gambar JPEG langsung tanpa menjalankan JavaScript di perangkat penerima. Link tidak masuk daftar publik.

## Huruf majalah

[Coba editor Majalah](https://tegarrianto.github.io/klikbooth/?koleksi=kolase&gaya=majalah) atau buka **Teks → Majalah** untuk judul bingkai maupun teks bebas.

- Ketuk potongan huruf untuk mengganti font, tinta, warna kertas, dan kemiringannya.
- **Acak satu** mengubah potongan terpilih. **Kunci huruf** melindungi potongan bertanda kuning saat kamu memilih **Acak semua**.
- Simpan ke Draf atau Koleksi untuk mempertahankan setiap potongan. Link desain membawa tulisan dan pilihan huruf tanpa menyertakan foto.

## Pasang dan bagikan aplikasi

Buka ikon ponsel di bagian atas atau **Pasang & bagikan** di paling bawah. Pilih **Pasang Kedipita** bila browser menawarkannya, atau ikuti petunjuk yang muncul di perangkat. Di iPhone, gunakan menu Bagikan di Safari dan pilih Tambah ke Layar Utama. Sesudah ada keterangan siap offline, studio bisa dibuka kembali selama browser masih menyimpan data situs.

**Salin link aplikasi** menyalin alamat publik. Aplikasi pesan yang mendukung pratinjau dapat menampilkan sampul Kedipita 1200 × 630 piksel. Gambar pada kartu ini sama untuk semua orang. Untuk memperlihatkan hasil foto, gunakan tombol bagikan setelah mengunduh hasil.

## Font scrapbook

Buka **Teks** lalu ketik judul atau pilih **Tambah teks bebas**. Lihat contoh tulisanmu di 40 pilihan font dalam empat kelompok, **Scrapbook**, **Tangan**, **Pixel**, dan **Lainnya**. Tiap teks bebas bisa menggunakan kombinasi sendiri.

- **Barriecito + Gunting** untuk potongan majalah warna-warni.
- **Courier Prime + Koran** untuk judul bergaya mesin tik.
- **Kalam + Pita** untuk catatan tangan di sobekan kertas.

Pilih **Polos** untuk melepas efek kertas dan mempertahankan font.

## Stiker foto dan Padu padan

Di mode **Foto**, tekan **Bingkai → Potong foto** dan pilih foto orang. Kalau sudah ada beberapa foto, pilih salah satunya. Kamu juga bisa mengetuk foto di kanvas dan memilih **Hapus latar otomatis**.

- **Stiker bebas** menghilangkan latar dan melepaskan subjek dari slot foto.
- **Keluar bingkai** menampilkan latar asli di dalam slot dengan subjek di atas tepinya. **Kertas kosong** mempertahankan alas putih.
- Seret potongan, atur ukuran, kemiringan, warna dan tebal outline. Tekan **Kuas** untuk menghapus atau memulihkan bagian kecil. **Foto asli** membatalkan efek tanpa membuang hasil seleksi.
- **Unduh stiker PNG** menyimpan satu potongan transparan. **Unduh** di atas menyimpan komposisi lengkap. Gunakan **Draf** untuk menyimpan foto dan hasil kuas di browser ini.

Pemotong otomatis memuat model saat digunakan dan berjalan di browser. Hasil terbaik memakai potret dengan latar yang jelas berbeda. Rambut, jari, orang di kejauhan, dan latar ramai mungkin butuh koreksi. Model memisahkan orang sebagai satu bagian. Untuk benda, gunakan kuas manual.

Buka **Padu padan** dari Bingkai atau Desain untuk memasangkan tema apa pun dengan kartu musik, selotip, dekorasi pixel, doodle dan chat. Susunan foto khusus tersedia pada 48 tema Diary, Poster, Worlds, Desktop, Mixtape, 8-bit, Studio dan Zine. Tekan **Terapkan** setelah melihat pratinjau.

## Diary, Pixel & Musik

Tekan **Scrapbook**, **Pixel**, atau **Musik** di tab Bingkai. Tiap tema baru punya susunan foto sendiri. Ketuk tanda tambah untuk mengisi slot, lalu geser foto untuk mengatur potongannya. Ganti jumlah foto lewat **Tata letak**. Foto di luar jumlah slot tetap ada di sesi dan muncul lagi saat jumlah slot ditambah.

| Koleksi | Tema |
| --- | --- |
| [Scrapbook · Studio](https://tegarrianto.github.io/klikbooth/?koleksi=kolase) | Memo Pop, Orbit Club, Airmail, Latte Log, Seafoam, Dream Vault |
| [Scrapbook · Zine](https://tegarrianto.github.io/klikbooth/?koleksi=zine) | City Rush, Green Room, Moodboard, Night Pass, Doodle Lab, Toko Pita |
| [Scrapbook · Diary](https://tegarrianto.github.io/klikbooth/?koleksi=diary) | Sore Sore, Dear Me, Blue Notes, Matcha Trip, Cat Nap, Kabar Baik |
| [Scrapbook · Poster](https://tegarrianto.github.io/klikbooth/?koleksi=poster) | Overtime, Loud Cut, Kota Kita, Pop Soda, Roll 08, Hotline |
| [Pixel · Worlds](https://tegarrianto.github.io/klikbooth/?koleksi=pixel) | Sunset Run, Cloud Hop, Star Catch, Kebun Mini, Deep Save, Magic Loot |
| [Pixel · Desktop](https://tegarrianto.github.io/klikbooth/?koleksi=desktop) | Pink OS, Dial Up, Cat Chat, Co-op, Mint Cam, Save Slot |
| [Musik · Mixtape](https://tegarrianto.github.io/klikbooth/?koleksi=musik) | Biru AM, Kaset Sore, B-Side, Petal FM, Sea Glass, Last Train |
| [Musik · 8-bit](https://tegarrianto.github.io/klikbooth/?koleksi=8bit) | Bit Beat, Dream FM, Heart Sync, Boss Radio, Lagoon, Orbit 99 |

**Edit lagu** membuka kolom judul lagu, artis, dan potongan lirik hingga 105 karakter. Pilih gaya Player, Sorot lirik, atau Gelombang 8-bit. Kamu juga bisa menambahkan kartu ke bingkai lama lewat **Teks → Kartu musik**. Judul, artis, dan lirik bawaan adalah contoh rekaan. Kartu ini hiasan visual tanpa audio. Teks yang diisi ikut tersimpan di draf dan tautan desain.

## [Scrapbook klasik](https://tegarrianto.github.io/klikbooth/?koleksi=scrapbook)

Pilih koleksi Kolase di menu bingkai atau cari “scrapbook” di galeri.

| Koleksi | Tema |
| --- | --- |
| Pop | Mixtape, Matinee, Headliner, Orbit, Level Up, Disco Club |
| Jalan | Air Mail, Tide Club, Campfire, Flower Shop, Dog Park, Book Club |
| Jajan | Kopi Susu, Matcha, Berry Jam, Slice Club, Ramen Bar, Sundae |

- **Edit tulisan** untuk mengganti judul, catatan kecil, dan tahun. Gunakan **Acak huruf** untuk mengubah kombinasi potongan kertas atau pilih salah satu dari 60 font.
- **PNG transparan** mengunduh lapisan bingkai tanpa foto. Taruh foto di bawah lapisan ini di editor lain.
- **Desain → Bagikan** menghasilkan tautan agar teman bisa mengisi bingkai dengan foto mereka sendiri.
- **Unduh** menyimpan hasil yang sudah berisi foto.

## Coba sesi pertamamu

1. Pilih satu dari enam tata letak, mulai dari satu foto sampai enam foto.
2. Buka kamera atau ambil foto dari galeri. Setel timer dan ikuti ide pose di layar.
3. Ketuk dua foto untuk menukar urutannya sebelum masuk editor. Di editor, ketuk satu foto untuk memotong, mengganti, memutar atau menukar posisinya.
4. Gunakan tab **Desain** untuk membuat bingkai sendiri. Simpan desain ke **Koleksi** jika ingin memakainya lagi.
5. Buka **Draf** lalu pilih **Simpan draf baru** untuk melanjutkan sesi di lain waktu.
6. Unduh PNG atau JPG dengan ukuran asli, Story 9:16, Feed 4:5, persegi, atau 4R. Tata letak tiga atau empat foto berderet menghasilkan dua strip dalam satu lembar 4R (1200 × 1800 piksel).

## Mode animasi

Pilih **Live GIF** untuk mengulang urutan gambar atau **Boomerang** untuk memutarnya maju dan mundur. Gunakan foto yang ada, pilih 2–20 gambar dari galeri atau rekam selama dua detik. Atur kecepatan dari 0,5× sampai 2×, lalu pilih **Unduh GIF**. Animasi memakai satu kotak foto dan tidak menyertakan audio.

## Fitur editor

| Alat | Pilihan |
| --- | --- |
| Bingkai | 234 bingkai dalam 39 koleksi, dengan galeri, pencarian dan favorit |
| Desain | 29 motif, enam bentuk foto, warna solid dan gradasi, jarak foto, tepi, sudut serta tanggal |
| Stiker | 384 stiker dan aksesori, pencarian, kontrol posisi, ukuran, rotasi, duplikasi dan urutan lapisan |
| Teks | Judul bingkai, teks bebas, 40 pilihan font dengan pratinjau, warna dan garis luar |
| Filter | Sembilan pilihan tampilan termasuk Normal serta pengaturan kecerahan dan Beauty |

## Aksesori otomatis

Di tab **Stiker**, pilih **Pasang otomatis di wajah**. Pilih satu foto atau semua foto, lalu pilih aksesori. Setiap hasil deteksi menjadi lapisan yang bisa dipindah, diubah ukurannya atau dihapus. Untuk efek saat merekam, pilih aksesori di jendela kamera. Pencahayaan, sudut wajah, dan kinerja perangkat memengaruhi hasil. Gunakan penempatan manual jika wajah belum terbaca.

## Privasi dan penyimpanan

Kedipita memproses foto di perangkat menggunakan Canvas. Aplikasi tidak mengirim foto ke server. Simpan perubahan secara manual sebelum menutup halaman. **Draf** menyimpan foto, rekaman dan pengaturan di IndexedDB. Draf hanya bisa dibuka dari profil browser yang sama di perangkat dan alamat situs yang sama. Pengguna lain di profil itu juga bisa membukanya. Penghapusan data situs ikut menghapus draf. Unduh hasil akhir untuk menyimpan salinan terpisah. Koleksi desain dan daftar favorit tersimpan di browser yang sama. Deteksi wajah memakai posisi mata tanpa membuat profil identitas.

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
- **style.css** dan **arcade.css** mengatur tampilan responsif dan cetak.
- **scrapbook.js** mengatur kolase, tipografi guntingan, dan ekspor lapisan transparan.
- **cut.js** dan **cut-worker.js** mengatur pemotong orang, kuas, dan ekspor PNG.
- **mix.js** menangani Padu padan, dekorasi tambahan, dan pratinjau gabungan.
- **zine.js** mengatur posisi dan rotasi slot, tema baru, serta kartu musik.
- **pixel.js** mengatur stiker pixel dan slot kosong.
- **lettering.js** mengatur pilihan font, pratinjau tulisan, dan efek kertas.
- **world.js** menggambar lanskap pixel di luar kanvas foto.
- **kedipita.js** menangani urutan foto, draf lokal, ilustrasi Kedip Biru, dan pilihan ukuran hasil.
- **booth.js** mengelola pemutaran, efek wajah, galeri dan mode rekam.
- **packs.js** mendefinisikan tema, bentuk dan ilustrasi.
- **gif-worker.js** memproses animasi di Web Worker.

## Kredit

- [TensorFlow.js 4.22.0](https://github.com/tensorflow/tfjs) dan [MediaPipe Selfie Segmentation General v1](https://tfhub.dev/mediapipe/tfjs-model/selfie_segmentation/general/1) untuk memisahkan orang dari latar. Lisensi Apache 2.0 di tensorflow-LICENSE.txt.
- [face-api.js 0.22.2](https://github.com/justadudewhohacks/face-api.js) dengan Tiny Face Detector dan Face Landmark 68 Tiny untuk penempatan aksesori. Lisensi MIT disertakan.
- [gifenc 1.0.3](https://github.com/mattdesl/gifenc) untuk enkode GIF. Lisensi MIT disertakan.
- [Twemoji 16.0.1](https://github.com/jdecked/twemoji/tree/v16.0.1) oleh Twitter, Inc. dan kontributor, berlisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ilustrasi dipilih, disesuaikan ukurannya dan diberi garis tepi.
- Fredoka, DM Sans dan Caveat digunakan sesuai SIL Open Font License yang disertakan dalam repositori. Font tambahan disimpan dalam type.css dengan [lisensi masing-masing](font-licenses.txt).
