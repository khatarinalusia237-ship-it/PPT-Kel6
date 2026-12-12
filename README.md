# Presentasi API Security, OAuth 2.0, dan JWT

Proyek presentasi Kelompok 6 untuk mata kuliah Sistem Terdistribusi.

## Presentasi Online

Buka presentasi interaktif secara gratis di [GitHub Pages](https://khatarinalusia237-ship-it.github.io/PPT-Kel6/).

## Struktur Proyek

```text
index.html                 Presentasi web interaktif (35 slide)
css/                       Stylesheet untuk presentasi web
js/                        Data slide, navigasi, catatan, dan demo
pptx/                      File PowerPoint statis dan script pembuatnya
archive/legacy-presentation/
                            File dari versi presentasi web sebelumnya
```

Slide 1 memakai cover gaya lama dengan latar `archive/legacy-presentation/background/background1.jpg`, top bar, identitas kelompok, dan susunan anggota sesuai desain cover.

Slide 2–34 memakai background berurutan dari arsip: slide 2 memakai `background2.jpeg`, slide 3 memakai `background3.jpeg`, dan seterusnya sampai slide 34 memakai `background34.jpeg`. Slide 35 memakai kembali latar slide 34. Background bergerak perlahan, dipadukan dengan gradasi merah-biru dan teks kuning; gerak dapat dikurangi melalui pengaturan reduced motion pada perangkat.

Setiap halaman memiliki jaring dan beberapa avatar laba-laba yang bergerak melintasi layar, avatar manusia hijau dengan kepala, serta avatar hewan berbeda tiap slide. Seluruh slide 1–35 memakai palet konsisten: tombol biru transparan, judul kuning menyala, subjudul kuning tanpa glow, dan isi materi kuning pastel hingga cream. Elemen dekoratif ditempatkan di tepi bawah agar tidak menutupi materi. Ukuran navigasi atas diseragamkan dan konten dipadatkan agar terbaca dalam satu frame tanpa gulir vertikal. Nama di cover ditampilkan sebagai Khatarina, Arya, Anggun, Salma, Dewi, Veronica, dan Devita.

## Menjalankan Presentasi Web

Buka `index.html` di Google Chrome atau browser modern. Navigasi menggunakan tombol panah (`←` / `→`), `Space`, `Home`, dan `End`; tekan `F` untuk fullscreen dan `N` untuk catatan pembicara.
Tombol musik `♫` di navigasi bawah mengaktifkan instrumen orisinal untuk transisi ke slide 2 dan penutup slide 35; audio dimulai setelah tombol diklik karena aturan autoplay browser.

Presentasi web berisi 35 slide dengan urutan materi bertahap: fondasi dan ancaman API, mitigasi API, OAuth 2.0, JWT, sintesis, kuis, referensi di slide 34, lalu penutup di slide 35. Pantun penutup tersedia di Speaker Notes slide 35. Tombol Referensi pada navigasi atas membuka halaman 34. Menu LAB/DEMO, Daftar Isi, dan Notes ditampilkan sebagai halaman penuh di tab yang sama. Tombol **Coba Simulasi** tersedia pada slide 5, 9, 12, 15, 16, 18, 19, 20, 23, 25, 26, 27, dan 30; slide 11 menggunakan demo BOLA. Simulasi berjalan lokal di browser dan menampilkan contoh request, hasil, serta alasan keputusan keamanan.

Panel Lab/Demo, Daftar Isi, dan Notes mengikuti tampilan visual deck. Slide referensi menyediakan 15 tautan ke panduan OWASP/Microsoft, standar RFC dan NIST, makalah akademik, serta buku API security.

## File PowerPoint

`pptx/Keamanan_API_OAuth2_JWT.pptx` adalah deck statis 35 slide. Sampul memakai cover deck statis yang sudah ada; materi slide 2–34 memakai latar berurutan dari arsip, halaman referensi memuat 15 sumber, dan slide 35 menjadi penutup pantun. Simulasi interaktif disajikan sebagai langkah, pilihan skenario, dan hasil yang diharapkan. Untuk membuat ulang deck tersebut, jalankan `python pptx\build_deck.py` dari root proyek; script dan hasilnya tetap berada di folder `pptx/`.
