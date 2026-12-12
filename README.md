# Presentasi API Security, OAuth 2.0, dan JWT

Proyek presentasi Kelompok 6 untuk mata kuliah Sistem Terdistribusi.

## Presentasi Online

Buka dan bagikan presentasi interaktif secara gratis melalui [GitHub Pages](https://khatarinalusia237-ship-it.github.io/PPT-Kel6/). Tautan publik ini dapat dibuka di Chrome atau browser modern tanpa memasang aplikasi.

## Struktur Proyek

```text
index.html                 Presentasi web interaktif (26 slide)
css/                       Stylesheet untuk presentasi web
js/                        Data slide, navigasi, catatan, dan demo
pptx/                      File PowerPoint statis dan script pembuatnya
archive/legacy-presentation/
                            File dari versi presentasi web sebelumnya
```

Slide 1 memakai cover gaya lama dengan latar `archive/legacy-presentation/background/background1.jpg`, top bar, identitas kelompok, dan susunan anggota sesuai desain cover.

Slide 2–26 memakai background berurutan dari arsip (`background2.jpeg` hingga `background26.jpeg`). Background bergerak perlahan, dipadukan dengan gradasi merah-biru dan teks kuning; gerak dapat dikurangi melalui pengaturan reduced motion pada perangkat.

Setiap halaman memiliki jaring dan beberapa avatar laba-laba yang bergerak melintasi layar serta avatar hijau dan hewan dengan transparansi 50% agar tidak mengganggu materi. Bagian API Security, OAuth 2.0, dan JWT masing-masing memiliki halaman pembatas. Seluruh presentasi tetap berjumlah 26 slide, memakai palet konsisten, dan dipadatkan agar terbaca tanpa gulir vertikal. Nama di cover ditampilkan sebagai Khatarina, Arya, Anggun, Salma, Dewi, Veronica, dan Devita.

## Menjalankan Presentasi Web

Buka `index.html` di Google Chrome atau browser modern. Navigasi menggunakan tombol panah (`←` / `→`), `Space`, `Home`, dan `End`; tekan `F` untuk fullscreen dan `N` untuk catatan pembicara.
Tombol musik `♫` di navigasi bawah mengaktifkan instrumen orisinal untuk transisi ke slide 2 dan penutup slide 26; audio dimulai setelah tombol diklik karena aturan autoplay browser.

Presentasi web berisi 26 slide. Bagian JWT dimulai dengan pengantar pada slide 15 dan diikuti struktur, claims, decode, keamanan, serta validasi. Kuis berada di slide 24, referensi di slide 25, dan penutup di slide 26. Pantun penutup tersedia di Speaker Notes slide 26. Tombol JWT di navigasi atas langsung membuka slide 15; tombol Referensi membuka slide 25. Menu LAB/DEMO, Daftar Isi, dan Notes ditampilkan sebagai halaman penuh di tab yang sama. Simulasi lokal mencakup request API, BOLA/enumerasi, OAuth/PKCE, siklus token, JWT, dan skenario terpadu.

Panel Lab/Demo, Daftar Isi, dan Notes mengikuti tampilan visual deck. Slide referensi menyediakan 15 tautan ke panduan OWASP/Microsoft, standar RFC dan NIST, makalah akademik, serta buku API security.

## File PowerPoint

`pptx/build_deck.py` telah disesuaikan untuk menghasilkan deck statis 26 slide: cover, 23 halaman materi/kuis, referensi, dan penutup. File `.pptx` yang saat ini tersimpan belum dibangun ulang dan masih berisi 35 slide karena runtime Python tidak tersedia di environment ini. Untuk membangunnya, diperlukan Python dan paket `python-pptx`, lalu jalankan `python pptx\build_deck.py` dari root proyek.
