from pathlib import Path
import os
import re

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.util import Inches, Pt


ROOT = Path(__file__).resolve().parent.parent
OUTPUT = Path(__file__).resolve().parent / "Keamanan_API_OAuth2_JWT.pptx"
BACKGROUND_DIR = ROOT / "archive" / "legacy-presentation" / "background"
INK = RGBColor(7, 16, 31)
PANEL = RGBColor(11, 27, 47)
CREAM = RGBColor(246, 232, 200)
YELLOW = RGBColor(255, 232, 66)
SUBTITLE = RGBColor(242, 211, 110)
MUTED = RGBColor(246, 232, 200)
CYAN = RGBColor(53, 203, 224)
AMBER = RGBColor(255, 190, 83)
GREEN = RGBColor(92, 218, 160)
RED = RGBColor(255, 111, 124)


# Slide 1 stays sourced from the existing static deck. The remaining slide
# content follows the web presentation's sequence after its preserved cover.
PAGES = [
    {
        "section": "PEMBUKAAN",
        "title": "Tujuan Pembelajaran",
        "subtitle": "Di akhir sesi, peserta mampu menjelaskan alur identitas, akses, dan perlindungan API.",
        "cards": [
            ("Memahami API", "Kenali endpoint, request, response, serta aset dan data yang perlu dilindungi."),
            ("Membedakan kontrol", "Pisahkan autentikasi (siapa pengguna) dari otorisasi (apa yang boleh dilakukan)."),
            ("Menerapkan standar", "Gunakan OAuth 2.0, PKCE, scope, dan validasi JWT dengan benar."),
            ("Menguji risiko", "Kenali BOLA dan bandingkan hasil request rentan dengan kontrol yang aman."),
        ],
        "callout": "Alur belajar: dasar API → ancaman → identitas dan token → pengujian → mitigasi.",
    },
    {
        "section": "PEMBUKAAN",
        "title": "Peta Perjalanan Materi",
        "subtitle": "Susunan bertahap supaya konsep berikutnya selalu bertumpu pada konsep sebelumnya.",
        "cards": [
            ("1 · Fondasi", "API, request-response, aset, ancaman, dan prinsip keamanan."),
            ("2 · Akses", "Authentication, authorization, OWASP API Security, dan BOLA."),
            ("3 · Identitas", "OAuth 2.0, scope, PKCE, access token, refresh, dan revoke."),
            ("4 · Pembuktian", "JWT, skenario kegagalan, EDA, kuis, lalu simulasi terpadu."),
        ],
        "callout": "Istilah kunci akan digunakan konsisten pada contoh, simulasi, dan rangkuman.",
    },
    {
        "section": "DASAR API",
        "title": "Apa Itu API?",
        "subtitle": "Application Programming Interface adalah kontrak komunikasi antarkomponen aplikasi.",
        "cards": [
            ("Client", "Aplikasi web atau ponsel meminta tindakan dan data melalui endpoint."),
            ("Endpoint", "Alamat resource, misalnya /api/orders/104; ID di URL tetap harus diotorisasi."),
            ("Request", "Method, path, header, token, dan kadang body menentukan operasi yang diminta."),
            ("Response", "Server mengembalikan status dan data; jangan membocorkan informasi berlebih."),
        ],
        "callout": "HTTPS melindungi komunikasi saat transit, tetapi tidak menggantikan pemeriksaan hak akses.",
    },
    {
        "section": "DASAR API",
        "title": "Aset, Ancaman, dan Dampak",
        "subtitle": "Keamanan dimulai dari memahami apa yang dilindungi dan bagaimana ia dapat disalahgunakan.",
        "cards": [
            ("Aset", "Data pribadi, pesanan, token, kredensial, layanan, dan reputasi organisasi."),
            ("Ancaman", "Pencurian token, akses lintas pengguna, manipulasi parameter, dan penyalahgunaan endpoint."),
            ("Kerentanan", "Validasi input lemah, otorisasi hanya di client, atau pemeriksaan pemilik yang hilang."),
            ("Dampak", "Kebocoran, perubahan atau penghapusan data, gangguan layanan, dan kerugian kepercayaan."),
        ],
        "callout": "Lindungi setiap request di server; jangan percaya ID, role, atau status yang dikirim client.",
    },
    {
        "section": "DASAR API",
        "title": "Authentication ≠ Authorization",
        "subtitle": "Kedua kontrol saling melengkapi, tetapi menjawab pertanyaan yang berbeda.",
        "cards": [
            ("Authentication · AuthN", "“Siapa kamu?” Memverifikasi identitas, misalnya melalui login dan token yang valid."),
            ("Authorization · AuthZ", "“Boleh melakukan apa?” Memeriksa role, scope, kepemilikan, dan konteks resource."),
            ("Kesalahan umum", "Token valid membuktikan identitas, bukan otomatis hak untuk membuka semua resource."),
            ("Pemeriksaan benar", "Validasi identitas lebih dahulu, lalu cek izin spesifik untuk setiap aksi dan objek."),
        ],
        "callout": "AuthN berhasil + AuthZ gagal harus tetap berakhir dengan penolakan akses.",
    },
    {
        "section": "ANCAMAN API",
        "title": "OWASP API Security · Risiko Utama",
        "subtitle": "Sepuluh area risiko yang perlu dipertimbangkan saat merancang, membangun, dan menguji API.",
        "layout": "owasp",
        "cards": [
            ("API1 · BOLA", "Otorisasi objek"),
            ("API2 · Broken Auth", "Autentikasi"),
            ("API3 · BOPLA", "Properti objek"),
            ("API4 · Resource Use", "Konsumsi resource"),
            ("API5 · BFLA", "Fungsi / role"),
            ("API6 · Business Flows", "Alur bisnis"),
            ("API7 · SSRF", "Permintaan server"),
            ("API8 · Misconfiguration", "Konfigurasi"),
            ("API9 · Inventory", "Inventaris endpoint"),
            ("API10 · Unsafe APIs", "Konsumsi API pihak lain"),
        ],
        "callout": "Fokus contoh pada BOLA: identitas valid tidak berarti pengguna berhak atas objek milik orang lain.",
    },
    {
        "section": "ANCAMAN API",
        "title": "BOLA: Akses Objek Tanpa Izin",
        "subtitle": "Broken Object Level Authorization terjadi saat server tidak memeriksa hak pengguna atas objek yang diminta.",
        "cards": [
            ("Petunjuk", "Request berisi ID objek: orderId, userId, documentId, atau ID lain yang dapat ditebak/diubah."),
            ("Celah", "Server memeriksa format ID atau token, tetapi lupa membandingkan pemilik dan izin."),
            ("Dampak", "Pengguna dapat membaca, mengubah, atau menghapus objek pengguna lain."),
            ("Perbaikan", "Ambil objek dalam cakupan pemilik yang terautentikasi; tolak akses yang tidak sah."),
        ],
        "callout": "ID acak dan sulit ditebak bukan pengganti pemeriksaan otorisasi di server.",
    },
    {
        "section": "ANCAMAN API",
        "title": "Kasus BOLA: Pesanan Lintas Pengguna",
        "subtitle": "Contoh konseptual untuk menunjukkan mengapa pemeriksaan pemilik harus ada di setiap operasi objek.",
        "cards": [
            ("Konteks", "Khatarina dan Arya masing-masing memiliki pesanan. Khatarina sudah login dengan token valid."),
            ("Request", "Khatarina meminta GET /api/orders/ORD-ARYA-204 dengan ID pesanan Arya."),
            ("Rentan", "Server hanya memeriksa token valid, lalu mengirim detail pesanan Arya kepada Khatarina."),
            ("Aman", "Server membatasi pencarian ke pesanan milik Khatarina; objek Arya tidak dikembalikan."),
        ],
        "callout": "Hasil aman: tolak akses (mis. 403), atau 404 bila kebijakan aplikasi menyembunyikan keberadaan objek.",
    },
    {
        "section": "ANCAMAN API",
        "title": "Simulasi BOLA · Bandingkan Hasil",
        "subtitle": "Urutan simulasi statis: identitas Khatarina tetap sama, hanya kontrol otorisasi objek yang berubah.",
        "cards": [
            ("1 · Input", "Pengguna: Khatarina · Token: valid · Objek yang diminta: pesanan milik Arya."),
            ("2 · Kontrol mati", "Server tidak mengecek kepemilikan → respons 200 dan data pesanan Arya terbuka."),
            ("3 · Kontrol aktif", "Server mengecek pemilik → akses ditolak; isi pesanan tidak dikirim ke Khatarina."),
            ("4 · Kesimpulan", "Uji dengan dua akun dan ID objek silang; pastikan baca, ubah, dan hapus sama-sama terlindungi."),
        ],
        "callout": "Simulasi pada slide bersifat storyboard; jalankan pengujian hanya pada sistem yang diizinkan.",
    },
    {
        "section": "ANCAMAN API",
        "title": "Pola Implementasi Otorisasi Objek",
        "subtitle": "Otorisasi harus menjadi bagian dari query atau kebijakan server, bukan keputusan client.",
        "cards": [
            ("Pola rentan", "Cari order berdasarkan ID saja, lalu kirim hasil tanpa memastikan pemiliknya."),
            ("Pola aman", "Cari order dengan ID dan owner_id dari identitas terverifikasi dalam satu cakupan."),
            ("Pemeriksaan tulis", "Untuk update/delete, cek kepemilikan dan izin sebelum perubahan disimpan."),
            ("Respons", "Kirim data minimum; gunakan respons penolakan konsisten tanpa membocorkan detail sensitif."),
        ],
        "callout": "Jangan mengandalkan tombol tersembunyi, ID acak, atau validasi di browser sebagai kontrol keamanan.",
    },
    {
        "section": "ANCAMAN API",
        "title": "Risiko Lain dalam OWASP API",
        "subtitle": "BOLA bukan satu-satunya risiko: lindungi autentikasi, properti, fungsi, resource, dan alur bisnis.",
        "cards": [
            ("API2 · Authentication", "Lindungi login, token, sesi, pemulihan akun, serta pembatasan percobaan."),
            ("API3 · Object Properties", "Batasi field yang dapat dibaca/ditulis; jangan menerima properti sensitif dari client."),
            ("API4–6 · Abuse", "Terapkan kuota dan batas biaya, role untuk fungsi, serta aturan alur bisnis."),
            ("API7–10 · Operasi", "Validasi tujuan SSRF, konfigurasi, inventaris endpoint, dan respons API pihak ketiga."),
        ],
        "callout": "Gunakan threat modeling dan pengujian sesuai konteks aplikasi; daftar risiko bukan checklist satu kali.",
    },
    {
        "section": "OAUTH 2.0",
        "title": "OAuth 2.0 dan OpenID Connect",
        "subtitle": "OAuth memberi delegasi akses; OIDC menambahkan lapisan identitas untuk proses login.",
        "cards": [
            ("Resource Owner", "Pengguna yang menyetujui aplikasi mengakses resource tertentu."),
            ("Client", "Aplikasi yang meminta delegasi; dapat berupa aplikasi web atau native."),
            ("Authorization Server", "Mengautentikasi pengguna dan menerbitkan authorization code/token."),
            ("Resource Server", "API yang memvalidasi access token dan menerapkan izin atas resource."),
        ],
        "callout": "Gunakan Authorization Code + PKCE untuk aplikasi publik; jangan menanam client secret di aplikasi native.",
    },
    {
        "section": "OAUTH 2.0",
        "title": "Scope, Consent, dan Least Privilege",
        "subtitle": "Scope menyatakan jenis akses yang diminta; ia bukan pengganti otorisasi pada setiap objek.",
        "cards": [
            ("Permintaan", "Aplikasi meminta scope minimum yang dibutuhkan, misalnya orders:read."),
            ("Persetujuan", "Pengguna melihat tujuan akses dan menyetujui atau menolak permintaan."),
            ("Validasi API", "API memeriksa audience, scope yang diperlukan, dan izin objek pengguna."),
            ("Simulasi", "orders:read boleh membaca sesuai izin; scope yang kurang atau salah harus ditolak."),
        ],
        "callout": "Scope luas memperbesar dampak token yang bocor. Minta akses seperlunya dan batasi durasinya.",
    },
    {
        "section": "OAUTH 2.0",
        "title": "PKCE: Melindungi Authorization Code",
        "subtitle": "PKCE mengikat pertukaran code dengan aplikasi yang memulai alur autentikasi.",
        "cards": [
            ("1 · Buat verifier", "Client membuat nilai acak rahasia sementara dan menyimpannya selama alur berlangsung."),
            ("2 · Buat challenge", "Client menghitung S256(verifier) lalu mengirim challenge bersama permintaan otorisasi."),
            ("3 · Terima code", "Authorization Server mengembalikan code setelah pengguna menyetujui akses."),
            ("4 · Tukar code", "Client mengirim code dan verifier; server cocokkan challenge sebelum menerbitkan token."),
        ],
        "callout": "Simulasi: verifier salah atau code sudah dipakai → token tidak boleh diterbitkan.",
    },
    {
        "section": "OAUTH 2.0",
        "title": "Urutan Authorization Code + PKCE",
        "subtitle": "Ikuti perjalanan request dari aplikasi sampai API, lalu periksa kontrol di setiap batas kepercayaan.",
        "cards": [
            ("1–3 · Mulai", "Client membuat state dan PKCE; browser diarahkan ke Authorization Server dengan scope minimum."),
            ("4–6 · Persetujuan", "Pengguna login dan memberi consent; server mengirim authorization code ke redirect URI."),
            ("7–8 · Tukar", "Client memvalidasi state, lalu menukar code dan verifier untuk token melalui koneksi aman."),
            ("9–10 · Akses", "Client mengirim access token ke API; API memvalidasi token, scope, dan izin resource."),
        ],
        "callout": "State mengurangi risiko CSRF pada alur redirect; redirect URI harus didaftarkan dan dicocokkan tepat.",
    },
    {
        "section": "OAUTH 2.0",
        "title": "Simulasi Consent dan Pertukaran Token",
        "subtitle": "Dua jalur hasil consent dan satu gerbang verifikasi PKCE.",
        "cards": [
            ("Pilihan A · Setujui", "Pengguna menyetujui scope minimum → code diterbitkan untuk redirect URI terdaftar."),
            ("Pilihan B · Tolak", "Pengguna menolak → client menerima hasil penolakan dan tidak memperoleh token akses."),
            ("Gerbang PKCE", "Code + verifier cocok → pertukaran sukses; verifier salah/kode kedaluwarsa → ditolak."),
            ("Akses API", "Token yang terbit tetap harus memenuhi audience, expiry, scope, serta otorisasi objek."),
        ],
        "callout": "Consent bukan izin tanpa batas; API tetap mengotorisasi setiap operasi sesuai resource yang diminta.",
    },
    {
        "section": "OAUTH 2.0",
        "title": "Siklus Hidup Token",
        "subtitle": "Token memiliki masa berlaku dan prosedur pengelolaan; jangan memperlakukannya sebagai kredensial permanen.",
        "cards": [
            ("Access token", "Akses API untuk waktu terbatas; kirim melalui header Authorization, bukan URL."),
            ("Expiry", "Token kedaluwarsa → API menolak; client meminta akses baru melalui alur yang sesuai."),
            ("Refresh token", "Simpan dengan perlindungan lebih kuat; rotasi dan deteksi penggunaan ulang bila didukung."),
            ("Revoke", "Cabut token/sesi saat logout, kompromi, atau perubahan kebijakan; verifikasi efek pencabutan."),
        ],
        "callout": "Jangan mencatat token mentah di log, analitik, URL, atau pesan kesalahan.",
    },
    {
        "section": "OAUTH 2.0",
        "title": "Aplikasi Web vs Aplikasi Native",
        "subtitle": "Model penyimpanan dan ancaman berbeda; sesuaikan alur OAuth dengan jenis client.",
        "cards": [
            ("Web server", "Rahasiakan kredensial server; gunakan callback yang tervalidasi dan penyimpanan sesi aman."),
            ("SPA / browser", "Anggap client sebagai publik; gunakan Authorization Code + PKCE dan minimalkan paparan token."),
            ("Aplikasi native", "Buka browser sistem untuk autentikasi; hindari embedded webview dan client secret statis."),
            ("Semua client", "Validasi state/redirect, scope minimum, expiry, TLS, dan penanganan logout/revoke."),
        ],
        "callout": "Desain penyimpanan token harus mempertimbangkan risiko XSS, pencurian perangkat, dan akses lokal.",
    },
    {
        "section": "JWT",
        "title": "Struktur JWT",
        "subtitle": "JWT umumnya terdiri dari header, payload, dan signature yang dipisahkan titik.",
        "cards": [
            ("Header", "Memuat metadata seperti algoritma dan jenis token; server harus membatasi algoritma yang diterima."),
            ("Payload", "Memuat claims seperti sub, iss, aud, exp, dan scope; isi token biasanya dapat dibaca."),
            ("Signature", "Mendeteksi perubahan token dan membuktikan integritas sesuai kunci/algoritma yang benar."),
            ("Catatan penting", "Base64URL bukan enkripsi; jangan simpan rahasia atau data sensitif di payload biasa."),
        ],
        "callout": "Tanda tangan valid hanya satu bagian validasi; audience, issuer, expiry, dan izin tetap harus diperiksa.",
    },
    {
        "section": "JWT",
        "title": "Membaca Claims dengan Aman",
        "subtitle": "Decode membantu inspeksi, tetapi decode saja tidak membuktikan token tepercaya.",
        "cards": [
            ("sub", "Identitas subject; gunakan pemetaan identitas yang konsisten dan jangan percaya nilai dari client."),
            ("iss dan aud", "Pastikan penerbit tepercaya dan token memang ditujukan untuk API ini."),
            ("exp / nbf", "Tolak token yang kedaluwarsa atau belum berlaku; tangani clock skew secara terbatas."),
            ("scope / roles", "Gunakan hanya setelah signature dan claims tervalidasi; cek izin tindakan serta objek."),
        ],
        "callout": "Jangan menaruh password, nomor kartu, atau rahasia lain pada JWT yang dapat dibaca client.",
    },
    {
        "section": "JWT",
        "title": "Simulasi JWT · Decode dan Tampering",
        "subtitle": "Bandingkan token asli dengan payload yang diubah; perubahan tidak boleh melewati validasi signature.",
        "cards": [
            ("1 · Decode", "Baca header dan claims contoh untuk melihat sub, aud, exp, dan scope."),
            ("2 · Ubah", "Simulasi mengganti role/scope pada payload tanpa kunci penandatangan."),
            ("3 · Verifikasi", "Signature tidak cocok → server menolak token; jangan gunakan claims hasil decode mentah."),
            ("4 · Putusan", "Validasi algoritma allowlist, signature, issuer, audience, waktu, lalu izin request."),
        ],
        "callout": "Decoder adalah alat inspeksi, bukan alat validasi. Jangan menerima perubahan token sebagai akses sah.",
    },
    {
        "section": "JWT",
        "title": "Checklist Validasi JWT",
        "subtitle": "Lakukan semua pemeriksaan yang relevan di sisi server sebelum menggunakan claims.",
        "cards": [
            ("Signature dan algoritma", "Verifikasi dengan kunci tepercaya; tolak algoritma atau key ID yang tidak diizinkan."),
            ("Issuer dan audience", "Cocokkan iss dan aud dengan konfigurasi API, bukan dengan nilai dari token itu sendiri."),
            ("Waktu dan sesi", "Periksa exp, nbf, revocation/session policy, serta toleransi waktu yang terbatas."),
            ("Izin dan konteks", "Cek scope/role dan otorisasi objek; jangan menyamakan token valid dengan izin universal."),
        ],
        "callout": "Kegagalan pada satu pemeriksaan wajib berarti request ditolak dengan aman.",
    },
    {
        "section": "PENGUJIAN",
        "title": "Simulasi Kegagalan dan Hasil Aman",
        "subtitle": "Uji jalur gagal secara eksplisit; setiap kegagalan harus berhenti sebelum data atau aksi diberikan.",
        "cards": [
            ("Token tidak valid", "Signature salah / issuer tak dikenal → 401; tidak ada data yang diproses."),
            ("Scope kurang", "Token valid tetapi scope tidak cukup → 403; operasi tidak dijalankan."),
            ("Objek bukan milik", "Pengguna meminta ID objek orang lain → penolakan; tidak ada kebocoran isi."),
            ("Code / verifier salah", "PKCE gagal atau code kedaluwarsa → tidak ada access token yang diterbitkan."),
        ],
        "callout": "Uji juga log, pesan error, retry, dan efek samping agar jalur penolakan tidak membocorkan data.",
    },
    {
        "section": "PENGUJIAN",
        "title": "Trade-off dan Batasan Desain",
        "subtitle": "Kontrol keamanan perlu konsisten, dapat diuji, dan sesuai kebutuhan sistem.",
        "cards": [
            ("JWT vs sesi", "JWT dapat mengurangi lookup sesi, tetapi pencabutan dan perubahan izin bisa lebih rumit."),
            ("Token singkat", "Membatasi dampak pencurian, namun memerlukan pembaruan token dan UX yang baik."),
            ("403 vs 404", "403 jelas menyatakan larangan; 404 dapat menyembunyikan keberadaan resource sesuai kebijakan."),
            ("Defense in depth", "Gateway membantu, tetapi validasi dan otorisasi resource tetap harus di layanan pemilik data."),
        ],
        "callout": "Pilih desain dengan threat model dan uji operasional; tidak ada satu pola yang cocok untuk semua sistem.",
    },
    {
        "section": "MITIGASI",
        "title": "Checklist Mitigasi API",
        "subtitle": "Terjemahkan kontrol menjadi aturan implementasi dan pengujian yang dapat diulang.",
        "cards": [
            ("Identitas", "Gunakan alur standar, PKCE untuk public client, token singkat, dan penyimpanan yang aman."),
            ("Otorisasi", "Cek scope, role, dan kepemilikan di server untuk setiap fungsi dan objek."),
            ("Data", "Validasi input, batasi field yang dapat diubah, minimalkan output dan informasi error."),
            ("Operasional", "Batasi rate/resource, audit log tanpa token mentah, inventaris endpoint, dan pantau anomali."),
        ],
        "callout": "Uji positif dan negatif; pastikan pengujian mencakup akun berbeda dan objek lintas kepemilikan.",
    },
    {
        "section": "SINTESIS",
        "title": "Sintesis: Dari Login ke Akses Resource",
        "subtitle": "Rangkai semua kontrol dalam urutan request yang nyata.",
        "cards": [
            ("1 · Identitas", "Pengguna login melalui Authorization Server; aplikasi menggunakan alur OAuth/OIDC yang sesuai."),
            ("2 · Token", "Client menerima token setelah state, redirect, dan PKCE diverifikasi."),
            ("3 · Validasi", "API memvalidasi signature/claims, expiry, audience, issuer, dan scope."),
            ("4 · Otorisasi", "API memeriksa izin tindakan dan kepemilikan objek sebelum mengembalikan atau mengubah data."),
        ],
        "callout": "Satu kontrol yang hilang—terutama pemeriksaan objek—dapat membatalkan manfaat kontrol lainnya.",
    },
    {
        "section": "SIMULASI",
        "title": "EDA · Exercise-Driven Approach",
        "subtitle": "Latihan mengubah konsep menjadi keputusan yang dapat diamati dan dievaluasi.",
        "cards": [
            ("Skenario", "Baca konteks dan identifikasi aktor, resource, serta aksi yang diminta."),
            ("Prediksi", "Sebelum melihat hasil, tentukan kontrol apa yang wajib lolos dan apa yang harus ditolak."),
            ("Uji", "Ubah satu variabel terkontrol: scope, token, pemilik objek, atau status PKCE."),
            ("Refleksi", "Bandingkan hasil dengan ekspektasi; catat bukti, akar masalah, dan perbaikannya."),
        ],
        "callout": "Gunakan akun dan lingkungan latihan yang memang diizinkan; hindari pengujian terhadap sistem pihak lain.",
    },
    {
        "section": "SIMULASI",
        "title": "Arsitektur Sebelum dan Sesudah",
        "subtitle": "Bandingkan request yang terlalu dipercaya dengan alur pemeriksaan berlapis.",
        "cards": [
            ("Sebelum", "Client mengirim ID; API percaya token valid lalu mengambil objek berdasarkan ID saja."),
            ("Masalah", "Tidak ada pembatasan scope, pemeriksaan owner, atau validasi claims yang lengkap."),
            ("Sesudah", "API validasi token → scope/fungsi → query objek dalam cakupan pengguna → respons minimum."),
            ("Hasil", "Akses sah tetap berjalan; token salah, izin kurang, dan objek lintas pemilik ditolak."),
        ],
        "callout": "Gateway dapat menjadi lapisan tambahan, bukan alasan untuk menghilangkan otorisasi di service.",
    },
    {
        "section": "PENUTUP",
        "title": "Ringkasan Poin Penting",
        "subtitle": "Pegangan cepat untuk merancang, membangun, dan meninjau keamanan API.",
        "cards": [
            ("AuthN vs AuthZ", "Verifikasi identitas dahulu; setiap operasi tetap memerlukan pemeriksaan izin."),
            ("OAuth dan PKCE", "Delegasikan akses minimum; lindungi code dan kelola token sepanjang siklus hidupnya."),
            ("JWT", "Decode bukan validasi; verifikasi signature dan claims yang sesuai."),
            ("BOLA", "Setiap objek yang diminta harus diotorisasi terhadap pengguna dan aksi yang tepat."),
        ],
        "callout": "Prinsip inti: tolak secara aman, minimalkan hak, dan buktikan kontrol lewat pengujian.",
    },
    {
        "section": "KUIS",
        "title": "Kuis Pemahaman",
        "subtitle": "Jawab dahulu tanpa melihat slide berikutnya.",
        "cards": [
            ("1", "Apa beda autentikasi dan otorisasi?"),
            ("2", "Mengapa token valid tidak otomatis boleh membuka semua order?"),
            ("3", "Apa yang diverifikasi PKCE saat code ditukar?"),
            ("4–5", "Apakah decode JWT membuktikan keaslian? Sebutkan dua claims yang perlu divalidasi."),
        ],
        "callout": "Pilih jawaban yang menerangkan kontrol di sisi server, bukan sekadar tindakan di antarmuka.",
    },
    {
        "section": "KUIS",
        "title": "Kunci Jawaban dan Pembahasan",
        "subtitle": "Gunakan alasan berikut untuk memeriksa pemahaman, bukan sekadar menghafal istilah.",
        "cards": [
            ("1 · AuthN / AuthZ", "AuthN membuktikan identitas; AuthZ memutuskan tindakan/resource yang boleh diakses."),
            ("2 · BOLA", "Token mengidentifikasi peminta; server tetap wajib memeriksa izin dan pemilik objek."),
            ("3 · PKCE", "Verifier harus cocok dengan challenge yang terikat pada permintaan otorisasi."),
            ("4–5 · JWT", "Decode tidak memverifikasi signature; validasi misalnya iss, aud, exp, nbf, dan signature."),
        ],
        "callout": "Jawaban yang baik juga menjelaskan hasil aman saat pemeriksaan gagal: request ditolak tanpa data.",
    },
    {
        "section": "SIMULASI TERPADU",
        "title": "Simulasi Terpadu · Alur Skenario",
        "subtitle": "Khatarina menggunakan aplikasi pesanan; seluruh kontrol OAuth, JWT, scope, dan BOLA diuji berurutan.",
        "cards": [
            ("1 · Login", "Khatarina login; client memulai Authorization Code + PKCE dengan state dan scope minimum."),
            ("2 · Consent", "Khatarina menyetujui akses; code kembali ke redirect terdaftar dan verifier ditukar."),
            ("3 · Token/API", "API memvalidasi signature, issuer, audience, expiry, dan scope sebelum proses request."),
            ("4 · Pesanan", "Khatarina meminta order milik Arya: kontrol BOLA wajib menolak dan tidak mengirim isi pesanan."),
        ],
        "callout": "Hasil akhir yang diharapkan: jalur Khatarina ke order miliknya berhasil; jalur lintas pemilik ditolak.",
    },
    {
        "section": "REFERENSI",
        "title": "Referensi dan Bacaan Lanjutan",
        "subtitle": "15 sumber primer, akademik, dan praktis sebagai acuan materi.",
        "layout": "references",
        "cards": [
            ("01 · OWASP API Security Top 10 — 2023", "OWASP Foundation · web"),
            ("02 · OWASP API Security Project", "OWASP Foundation · web"),
            ("03 · Architectural Styles and the Design of Network-based Software Architectures", "Roy T. Fielding · disertasi · 2000"),
            ("04 · RFC 6749: The OAuth 2.0 Authorization Framework", "IETF · standar · 2012"),
            ("05 · RFC 6750: OAuth 2.0 Bearer Token Usage", "IETF · standar · 2012"),
            ("06 · RFC 7636: Proof Key for Code Exchange (PKCE)", "IETF · standar · 2015"),
            ("07 · RFC 8252: OAuth 2.0 for Native Apps", "IETF · praktik aplikasi native · 2017"),
            ("08 · RFC 9700: OAuth 2.0 Security Best Current Practice", "IETF · praktik keamanan · 2025"),
            ("09 · RFC 7519: JSON Web Token (JWT)", "IETF · standar · 2015"),
            ("10 · RFC 8725: JSON Web Token Best Current Practices", "IETF · praktik keamanan · 2020"),
            ("11 · RFC 7515: JSON Web Signature (JWS)", "IETF · standar · 2015"),
            ("12 · OpenID Connect Core 1.0", "OpenID Foundation · spesifikasi"),
            ("13 · NIST SP 800-63B-4: Authentication and Authenticator Management", "NIST · pedoman identitas digital · 2025"),
            ("14 · A Comprehensive Formal Security Analysis of OAuth 2.0", "Fett, Küsters & Schmitz · ACM CCS · 2016"),
            ("15 · API Security in Action", "Neil Madden · Manning Publications · buku · 2020"),
        ],
        "callout": "Buka tautan pada versi web untuk membaca dokumen sumber lengkap.",
    },
    {
        "section": "PENUTUP",
        "title": "Terima Kasih",
        "subtitle": "Semoga materi ini bermanfaat untuk merancang API yang aman.",
        "layout": "closing",
        "cards": [
            ("Sampiran", "Pergi ke taman memetik melati,\nBurung merpati hinggap di dahan."),
            ("Isi", "OAuth dan JWT menjaga identitas diri,\nHak akses terjaga, data pun aman."),
        ],
        "callout": "Salam dari Kelompok 6",
        "notes": "Pergi ke taman memetik melati, burung merpati hinggap di dahan. OAuth dan JWT menjaga identitas diri, hak akses terjaga, data pun aman.",
    },
]

SOURCE_PAGES = PAGES


def merged_page(section, title, subtitle, cards, callout, layout=None):
    page = {
        "section": section,
        "title": title,
        "subtitle": subtitle,
        "cards": cards,
        "callout": callout,
    }
    if layout:
        page["layout"] = layout
    return page


PAGES = [
    merged_page(
        "PEMBUKAAN",
        "Tujuan dan Alur Pembelajaran",
        "Urutan belajar membawa peserta dari dasar API hingga keputusan akses yang aman.",
        [
            ("Fondasi API", "Kenali endpoint, request-response, aset, ancaman, dan data yang perlu dilindungi."),
            ("Kontrol akses", "Bedakan autentikasi dari otorisasi; pahami OWASP API dan risiko BOLA."),
            ("Identitas dan token", "Pelajari OAuth 2.0, scope, PKCE, siklus token, serta validasi JWT."),
            ("Penerapan", "Uji skenario, nilai trade-off, lalu rangkum kontrol di sisi server."),
        ],
        "Prinsip inti: autentikasi → token → validasi → otorisasi per objek.",
    ),
    merged_page(
        "DASAR API",
        "Fondasi API: Request, Aset, dan Ancaman",
        "Pahami komunikasi client-server dan risiko yang harus dikendalikan sebelum merancang otorisasi.",
        [
            ("Client dan endpoint", "Web atau ponsel meminta resource melalui endpoint, misalnya GET /api/orders/104."),
            ("Request dan response", "Periksa method, path, header, token, dan body; kembalikan status serta data minimum."),
            ("Aset dan ancaman", "Lindungi data pribadi, pesanan, token, kredensial, layanan, dan reputasi dari pencurian serta manipulasi."),
            ("Kelemahan dan dampak", "Owner check yang hilang atau kontrol client dapat menyebabkan kebocoran, perubahan data, dan gangguan."),
        ],
        "HTTPS melindungi komunikasi saat transit, bukan menggantikan pemeriksaan izin di server.",
    ),
    SOURCE_PAGES[4],
    merged_page(
        "ANCAMAN API",
        "OWASP API Security: Sepuluh Risiko Utama",
        "Peta risiko API dan kontrol praktis untuk autentikasi, properti, fungsi, resource, serta alur bisnis.",
        [
            ("API1 · BOLA", "Otorisasi objek."),
            ("API2–3 · Auth dan properti", "Lindungi login, token, field yang dapat dibaca/ditulis, dan properti sensitif."),
            ("API4–6 · Abuse", "Batasi konsumsi resource; cek role/fungsi dan aturan alur bisnis."),
            ("API7–10 · Operasi", "Kendalikan SSRF, konfigurasi, inventaris endpoint, dan konsumsi API pihak lain."),
            ("API5 · BFLA", "Otorisasi fungsi dan role."),
            ("API6 · Business Flows", "Lindungi alur bisnis."),
            ("API7 · SSRF", "Validasi permintaan yang dibuat server."),
            ("API8 · Misconfiguration", "Amankan konfigurasi layanan."),
            ("API9 · Inventory", "Inventaris endpoint dan versi."),
            ("API10 · Unsafe APIs", "Validasi respons API pihak ketiga."),
        ],
        "BOLA menjadi fokus contoh: identitas valid tidak otomatis memberi hak atas objek orang lain.",
        "owasp",
    ),
    SOURCE_PAGES[6],
    merged_page(
        "ANCAMAN API",
        "Kasus dan Simulasi BOLA: Pesanan Lintas Pengguna",
        "Bandingkan respons ketika pemeriksaan kepemilikan dimatikan dan diaktifkan.",
        [
            ("Konteks dan input", "Khatarina memiliki token valid, lalu meminta GET /api/orders/ORD-ARYA-204 milik Arya."),
            ("Kontrol mati", "Server hanya memeriksa token → respons 200 membocorkan detail pesanan Arya."),
            ("Kontrol aktif", "Server membatasi query pada pemilik terautentikasi → akses ditolak tanpa mengirim isi objek."),
            ("Uji hasil", "Uji baca, ubah, dan hapus dengan dua akun; gunakan 403 atau 404 sesuai kebijakan."),
        ],
        "ID acak, tombol tersembunyi, dan validasi browser bukan pengganti owner check di server.",
    ),
    SOURCE_PAGES[9],
    merged_page(
        "OAUTH 2.0",
        "OAuth 2.0, OpenID Connect, dan Scope",
        "Delegasikan akses terbatas tanpa membagikan password; bedakan otorisasi dari identitas pengguna.",
        [
            ("Peran dan tujuan", "Resource Owner menyetujui akses; Client meminta; Authorization Server menerbitkan token; Resource Server melindungi API."),
            ("OAuth dan OIDC", "OAuth mengatur akses; OpenID Connect menambahkan identitas/login di atas OAuth."),
            ("Scope dan consent", "Minta scope minimum seperti orders:read; pengguna dapat menyetujui atau menolak."),
            ("Pemeriksaan API", "Scope membatasi jenis operasi, tetapi API tetap memeriksa izin tindakan dan kepemilikan objek."),
        ],
        "Jangan menyamakan persetujuan scope dengan izin universal untuk semua resource.",
    ),
    merged_page(
        "OAUTH 2.0",
        "Authorization Code + PKCE: Alur dan Pertukaran",
        "Ikuti alur dari permintaan izin sampai API; verifier harus cocok sebelum token diterbitkan.",
        [
            ("1 · Challenge", "Client membuat verifier acak, menyimpan sementara, lalu mengirim S256(verifier) sebagai challenge."),
            ("2 · Otorisasi", "Client memakai state dan scope minimum; pengguna login dan memberi consent pada Authorization Server."),
            ("3 · Authorization code", "Code sekali pakai dikirim ke redirect URI yang terdaftar; client memvalidasi state."),
            ("4 · Tukar dan akses", "Client menukar code + verifier; API kemudian memeriksa token, scope, dan izin resource."),
        ],
        "Verifier salah, code kedaluwarsa/dipakai ulang, atau redirect tidak cocok harus ditolak.",
    ),
    SOURCE_PAGES[15],
    SOURCE_PAGES[16],
    SOURCE_PAGES[17],
    merged_page(
        "BAGIAN 3 • JWT",
        "Bagian 3: JSON Web Token (JWT)",
        "JWT membawa klaim identitas dan akses yang dapat diverifikasi oleh API.",
        [
            ("Apa itu JWT?", "Format token ringkas untuk membawa klaim antara pihak; sering digunakan sebagai access token pada API."),
            ("Tiga bagian", "Header, payload, dan signature dipisahkan titik. Header serta payload dapat dibaca setelah Base64URL decode."),
            ("Tanda tangan", "Signature membantu memeriksa integritas token, tetapi tidak mengenkripsi isi payload."),
            ("Periksa di API", "Server membatasi algoritma, memvalidasi signature dan claims, lalu memeriksa scope serta izin objek."),
        ],
        "JWT mulai di halaman ini; lanjutkan ke struktur, claims, decode, dan validasinya.",
    ),
    SOURCE_PAGES[18],
    merged_page(
        "JWT",
        "Claims JWT dan Decode: Baca, Jangan Langsung Percaya",
        "Payload dapat dibaca; hasil decode tidak membuktikan signature atau claims tepercaya.",
        [
            ("Header dan payload", "Header memuat metadata algoritma; payload dapat memuat sub, iss, aud, exp, dan scope."),
            ("Makna claims", "Cocokkan subject, issuer, audience, masa berlaku, dan izin dengan konteks API."),
            ("Simulasi perubahan", "Mengubah role/scope tanpa kunci mengubah token dan membuat signature tidak cocok."),
            ("Keputusan server", "Batasi algoritma; verifikasi signature dan claims sebelum cek scope serta izin objek."),
        ],
        "Base64URL bukan enkripsi; jangan menaruh password atau rahasia di payload.",
    ),
    SOURCE_PAGES[21],
    merged_page(
        "PENGUJIAN",
        "Uji Kegagalan dan Trade-off",
        "Jalur gagal harus menolak dengan aman; pilih desain berdasarkan threat model dan kebutuhan operasional.",
        [
            ("Token / PKCE gagal", "Signature atau issuer salah, verifier tidak cocok, atau code kedaluwarsa → token/data tidak diberikan."),
            ("Izin / objek gagal", "Scope kurang atau objek bukan milik peminta → operasi ditolak tanpa kebocoran."),
            ("JWT vs sesi", "JWT dapat mengurangi lookup, tetapi pencabutan dan perubahan izin lebih rumit."),
            ("Respons dan lapisan", "403 jelas; 404 dapat menyembunyikan resource. Gateway membantu, tetapi service tetap memeriksa izin."),
        ],
        "Uji log, pesan error, retry, dan efek samping; jangan sampai jalur penolakan membocorkan data.",
    ),
    SOURCE_PAGES[24],
    SOURCE_PAGES[25],
    merged_page(
        "SIMULASI",
        "Latihan dan Arsitektur Aman",
        "Gunakan latihan terkontrol untuk membandingkan request rentan dengan pemeriksaan berlapis.",
        [
            ("Skenario dan prediksi", "Identifikasi aktor, resource, aksi, dan kontrol yang seharusnya lolos atau ditolak."),
            ("Uji satu variabel", "Ubah scope, token, pemilik objek, atau status PKCE pada lingkungan yang diizinkan."),
            ("Sebelum", "Client mengirim ID; API percaya token valid lalu mengambil objek tanpa cek owner atau scope."),
            ("Sesudah", "Validasi token → scope/fungsi → query dalam cakupan pemilik → respons minimum; catat hasil dan perbaikan."),
        ],
        "Gateway adalah lapisan tambahan, bukan alasan menghapus otorisasi di service pemilik data.",
    ),
    SOURCE_PAGES[28],
    merged_page(
        "KUIS",
        "Kuis Pemahaman dan Pembahasan",
        "Coba jawab dahulu, lalu gunakan pembahasan untuk memeriksa alasan di balik setiap kontrol.",
        [
            ("1 · AuthN / AuthZ", "Apa bedanya? AuthN membuktikan identitas; AuthZ menentukan tindakan dan resource yang boleh diakses."),
            ("2 · BOLA", "Mengapa token valid tak membuka semua order? Server wajib memeriksa izin dan pemilik objek."),
            ("3 · PKCE", "Apa yang diverifikasi? Verifier harus cocok dengan challenge yang terikat pada permintaan otorisasi."),
            ("4–5 · JWT", "Decode bukan verifikasi signature; cek signature serta claims seperti iss, aud, exp, dan nbf."),
        ],
        "Jika satu pemeriksaan gagal, request ditolak tanpa data; jangan hanya menghafal istilah.",
    ),
    SOURCE_PAGES[31],
    SOURCE_PAGES[32],
    SOURCE_PAGES[33],
]


def add_rect(slide, x, y, w, h, fill, line=None, radius=False, transparency=0):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE
    shape = slide.shapes.add_shape(
        shape_type, Inches(x), Inches(y), Inches(w), Inches(h)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    shape.fill.transparency = transparency
    shape.line.color.rgb = line or fill
    return shape


def add_text(slide, text, x, y, w, h, size, color, bold=False, font="Aptos"):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    frame = box.text_frame
    frame.clear()
    frame.word_wrap = True
    frame.margin_left = Inches(0.08)
    frame.margin_right = Inches(0.08)
    frame.margin_top = Inches(0.04)
    frame.margin_bottom = Inches(0.03)
    frame.vertical_anchor = MSO_ANCHOR.MIDDLE
    paragraph = frame.paragraphs[0]
    paragraph.text = text
    paragraph.font.name = font
    paragraph.font.size = Pt(size)
    paragraph.font.bold = bold
    paragraph.font.color.rgb = color
    return box


def add_card(slide, card, x, y, w, h, compact=False):
    title, body = card
    add_rect(slide, x, y, w, h, PANEL, line=RGBColor(38, 72, 99), radius=True)
    add_rect(slide, x, y + 0.08, 0.055, h - 0.16, CYAN, line=CYAN)
    title_size = 13 if compact else (17 if len(title) < 25 else 15)
    body_size = 10.5 if compact else (13.5 if len(body) > 125 else 15)
    add_text(slide, title, x + 0.18, y + 0.10, w - 0.35, 0.46, title_size, SUBTITLE, True)
    add_text(slide, body, x + 0.18, y + 0.58, w - 0.36, h - 0.67, body_size, CREAM)


def add_cards(slide, page):
    cards = page["cards"]
    layout = page.get("layout")
    if layout == "references":
        left, gap, width, height = 0.72, 0.18, 5.86, 0.49
        top, row_gap = 1.94, 0.055
        for index, (title, source) in enumerate(cards):
            row, col = divmod(index, 2)
            x = left + col * (width + gap)
            y = top + row * (height + row_gap)
            add_rect(slide, x, y, width, height, PANEL, line=RGBColor(38, 72, 99), radius=True)
            add_text(slide, title, x + 0.10, y + 0.015, width - 0.20, 0.26, 10, SUBTITLE, True)
            add_text(slide, source, x + 0.10, y + 0.25, width - 0.20, 0.21, 8.5, CREAM)
        return

    if layout == "owasp":
        left, gap, width, height = 0.70, 0.16, 2.35, 1.50
        top, row_gap = 2.05, 0.20
        for index, card in enumerate(cards):
            row, col = divmod(index, 5)
            add_card(
                slide,
                card,
                left + col * (width + gap),
                top + row * (height + row_gap),
                width,
                height,
                compact=True,
            )
        return

    left, right, gap = 0.72, 12.62, 0.25
    if len(cards) == 1:
        add_card(slide, cards[0], left, 2.35, right - left, 3.70)
    elif len(cards) == 2:
        width = (right - left - gap) / 2
        add_card(slide, cards[0], left, 2.35, width, 3.70)
        add_card(slide, cards[1], left + width + gap, 2.35, width, 3.70)
    elif len(cards) == 3:
        width = (right - left - 2 * gap) / 3
        for index, card in enumerate(cards):
            add_card(slide, card, left + index * (width + gap), 2.35, width, 3.70)
    else:
        width = (right - left - gap) / 2
        height = 1.86
        row_gap = 0.16
        for index, card in enumerate(cards):
            row, col = divmod(index, 2)
            add_card(
                slide,
                card,
                left + col * (width + gap),
                2.02 + row * (height + row_gap),
                width,
                height,
            )


def add_content_page(prs, page, page_number):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    background_number = min(page_number, 26)
    image_path = BACKGROUND_DIR / f"background{background_number}.jpeg"
    if not image_path.is_file():
        raise FileNotFoundError(f"Background image not found: {image_path}")
    slide.shapes.add_picture(
        str(image_path), 0, 0, width=prs.slide_width, height=prs.slide_height
    )
    add_rect(slide, 0, 0, 13.333, 7.5, INK, transparency=15)
    add_rect(slide, 0.70, 0.34, 0.08, 0.36, CYAN)
    add_text(slide, page["section"], 0.90, 0.29, 8.6, 0.42, 11, CYAN, True)
    add_text(slide, f"{page_number:02d} / 26", 11.55, 0.29, 1.05, 0.42, 11, MUTED, True)
    add_text(slide, page["title"], 0.68, 0.77, 12.0, 0.65, 30, YELLOW, True)
    add_text(slide, page["subtitle"], 0.72, 1.44, 11.9, 0.48, 15, SUBTITLE)
    add_cards(slide, page)
    callout = page.get("callout")
    if callout:
        add_rect(slide, 0.72, 6.28, 11.90, 0.62, RGBColor(35, 38, 43), line=AMBER, radius=True)
        add_text(slide, callout, 0.90, 6.34, 11.55, 0.49, 13, CREAM)
    return slide


def preserve_cover_and_add_pages():
    if not OUTPUT.is_file():
        raise FileNotFoundError(
            f"Cannot preserve the existing static cover; deck not found: {OUTPUT}"
        )

    prs = Presentation(str(OUTPUT))
    if not prs.slides:
        raise ValueError(f"The existing presentation has no cover slide: {OUTPUT}")

    # Keep the original cover artwork and layout; only correct its page count.
    for shape in prs.slides[0].shapes:
        if not shape.has_text_frame:
            continue
        text = shape.text.strip()
        if re.fullmatch(r"0?1\s*/\s*(?:10|34|35)", text):
            shape.text = "01 / 26"

    slide_ids = prs.slides._sldIdLst
    while len(slide_ids) > 1:
        slide_id = slide_ids[-1]
        slide_ids.remove(slide_id)
        prs.part.drop_rel(slide_id.rId)
    cover_rid = slide_ids[0].rId
    for relation in list(prs.part.rels.values()):
        if relation.reltype == RT.SLIDE and relation.rId != cover_rid:
            prs.part.drop_rel(relation.rId)

    if len(PAGES) != 25:
        raise ValueError(f"Expected 25 pages after the cover, found {len(PAGES)}")
    for page_number, page in enumerate(PAGES, start=2):
        slide = add_content_page(prs, page, page_number)
        if page.get("notes"):
            slide.notes_slide.notes_text_frame.text = page["notes"]

    temporary_output = OUTPUT.with_name(OUTPUT.stem + ".tmp" + OUTPUT.suffix)
    try:
        prs.save(str(temporary_output))
        os.replace(temporary_output, OUTPUT)
    finally:
        if temporary_output.exists():
            temporary_output.unlink()


if __name__ == "__main__":
    preserve_cover_and_add_pages()
    print(f"Built {len(PAGES) + 1} slides: {OUTPUT}")
