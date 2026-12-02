# Desain Portofolio Gus Adi

## Arah visual

Portofolio multi-halaman dengan gaya editorial teknis. Nama, peran, dan proyek menjadi fokus utama. Galaksi spiral pada hero menghubungkan aksen orbit di navigasi, terminal, dan ilustrasi proyek. Tema awal gelap dengan pilihan tema terang. Space Grotesk digunakan untuk judul, Inter untuk isi, dan monospace untuk detail teknis.

| Token | Gelap | Terang |
| --- | --- | --- |
| Latar | `#0b1018` | `#f4f7fc` |
| Permukaan | `#121b29` | `#ffffff` |
| Teks utama | `#f1f5ff` | `#15223a` |
| Teks sekunder | `#b0bfd3` | `#42516a` |
| Aksen biru | `#99bdff` | `#234f9a` |

Token komponen dan breakpoint dikelola di `src/styles/global.css`.

## Navigasi dan preferensi

- Saat radial tertutup, rail desktop menampilkan label halaman aktif dan ornamen orbit. Keduanya memudar saat radial dibuka. Pilihan halaman berada di satu daftar radial. Tombol Menu membuka enam tombol terpisah di sepanjang busur. Sepasang garis orbit tipis mengikuti sisi dalam lengkungan tombol. Bentuk kapsul dan jarak vertikal yang merata membantu keenam tujuan terbaca sebagai satu kelompok. Busur desktop memakai setengah kiri viewport. Tombol radial mengambang di atas blur lokal di area tersebut. Gradasi elips melembutkan tepian blur di sepanjang bulan sabit. Konten di luar area tersebut tetap tajam, dapat diklik, dan dapat digulir.
- Pada lebar hingga `55rem` atau tinggi hingga `28rem`, tombol Menu berada di bawah layar dan tujuan terbuka dalam bentuk kipas. Kipas memakai setengah bagian bawah viewport dengan orbit elips. Pada layar yang sangat pendek, area minimum menjaga jarak antartombol. Menu menutup dari tombol yang sama, saat tujuan dipilih, saat pengguna menekan Escape, atau saat pengguna mengklik di luarnya.
- Tautan navigasi tetap tersedia saat JavaScript tidak berjalan. Pada layar kecil, tautan tampil sebagai daftar biasa. Preferensi bahasa dan tema memakai pilihan lokal yang valid jika tersedia.
- Saat menu dibuka, tautan bergeser dari pusat ke posisi orbit secara bergiliran. Saat ditutup, tautan langsung keluar dari urutan fokus, mengerut, dan kembali ke arah tombol Menu sambil memudar.
- Astro mulai mengambil dokumen tujuan saat pengunjung membuka menu atau berinteraksi dengan tautan utama. Saat tujuan dipilih, halaman disiapkan sambil radial menutup. Astro ClientRouter mengganti konten dan animasi CSS singkat mengantar konten baru. Font Inter dan Space Grotesk disajikan dari situs sendiri.
- Berkas HTML yang diambil saat menu dibuka dapat dipakai kembali selama 30 detik. Animasi tutup berjalan bersamaan dengan pemuatan halaman dan memiliki batas tunggu 125 ms.
- Beranda, Proyek, Profil, Keahlian, GitHub, dan Kontak memiliki URL masing-masing. Tombol radial halaman aktif memakai warna aksen dan `aria-current="page"`. Tautan anchor dari beranda versi lama dialihkan ke halaman terkait saat JavaScript tersedia.
- Tombol Menu menerima fokus saat menu dibuka dan saat menu ditutup lewat tombol atau Escape. Preferensi reduced motion mematikan animasi, transisi, dan scroll halus.

## Konten dan layout

- Konten dipusatkan dengan lebar maksimum yang konsisten. Setiap halaman menampilkan judul di atas isi utama.
- Hero menampilkan nama, peran, pengantar singkat, dan tombol menuju proyek atau kontak. Panel `profile.ts` meringkas fokus dan menyediakan tautan GitHub. Kartu eksplorasi di bawah hero mengarah ke proyek, keahlian, dan GitHub.
- Kartu studi kasus berukuran sama pada tata letak dua dan tiga kolom. Pada layar sempit, kartu disusun dalam satu kolom dengan tinggi sesuai isi. Judul Alur utama, judul Rincian studi kasus, dan label rincian yang tersedia sejajar pada tata letak beberapa kolom. Alur utama dan rincian studi kasus terlihat sejak halaman dibuka. Pembaca dapat melipat rincian dengan elemen HTML `details`.
- Kartu menggunakan screenshot asli jika aset tersedia. Ilustrasi CSS mendampingi proyek yang belum memiliki screenshot.
- Profil menampilkan foto setengah badan di samping biodata, pengalaman, dan pendidikan. Di layar sempit, foto berada di atas biodata. Kartu fokus belajar muncul di bawahnya. Halaman Keahlian mengelompokkan teknologi yang sudah digunakan dan menautkan contoh penerapannya ke studi kasus.
- GitHub menampilkan statistik, kalender, dan repositori publik yang baru diperbarui jika data tersedia. Kalender 12 bulan memakai lebar panel di desktop dan dapat digeser secara horizontal pada layar sempit. Tautan profil tetap terlihat saat pemuatan dan kegagalan. Kontak menampilkan tautan sosial yang dikonfirmasi pemilik serta topik percakapan dengan subjek email yang terisi sesuai bahasa.

## Visual galaksi dan gerak

- `public/galaxy-hero.webp` adalah ilustrasi galaksi dekoratif dari imagegen bawaan. Aset yang sama dipakai pada Beranda, judul tiap halaman, dan ilustrasi proyek untuk menghemat unduhan.
- Judul Proyek, Profil, Keahlian, GitHub, dan Kontak memakai komponen `SectionMasthead.astro`. Warna nebula masing-masing halaman diteruskan sebagai aksen lembut pada panel isinya.
- Hero dan banner memakai ilustrasi galaksi dan orbit CSS statis.
- Tema terang memakai detail lengan spiral dari ilustrasi yang sama sebagai masker luminans. Warna biru, ungu, dan aksen tiap halaman mewarnai galaksi dengan tepi yang menyatu ke permukaan terang.

### Prompt imagegen

> Use case: stylized-concept. Asset type: decorative background for a developer portfolio hero. Wide 3:2 cinematic deep-space scene. A single clearly recognizable tilted spiral galaxy, centered at 63% horizontal and 50% vertical, with a luminous periwinkle and pale warm-white core, rich indigo and violet dust arms, fine wisps of icy blue and a sparse authentic scattering of tiny white stars. The galaxy fills most of the frame while dissolving organically into completely dark midnight navy at the outer edges, especially the left third, for a clean blend behind website content. Professional observatory photography aesthetic, nuanced contrast, crisp starlight, restrained color. No planets, astronauts, text, letters, borders, logos, interface, or watermark.
