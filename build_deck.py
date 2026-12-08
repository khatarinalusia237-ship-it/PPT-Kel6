from math import sin
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_CONNECTOR, MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt


ROOT = Path(__file__).parent
OUTPUT = ROOT / "Keamanan_API_OAuth2_JWT.pptx"
BACKGROUND = ROOT / "blue_motion.gif"

W, H = 1280, 720
SLIDE_W, SLIDE_H = 13.333, 7.5
INK = (5, 9, 18)
PANEL = (10, 20, 36)
PANEL_ALT = (12, 27, 47)
BLUE = (40, 145, 255)
CYAN = (68, 224, 255)
PALE = (222, 237, 250)
MUTED = (140, 164, 190)
GREEN = (93, 229, 174)
AMBER = (255, 195, 91)
RED = (255, 111, 130)


def build_background():
    frames = []
    for frame_index in range(24):
        base = Image.new("RGB", (W, H), INK)
        glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        gd = ImageDraw.Draw(glow)
        drift = frame_index * 13
        for x in range(-400, W + 400, 180):
            xx = (x + drift) % (W + 360) - 180
            gd.ellipse((xx - 160, 370, xx + 160, 690), fill=(0, 84, 210, 19))
        glow = glow.filter(ImageFilter.GaussianBlur(65))
        base = Image.alpha_composite(base.convert("RGBA"), glow)
        draw = ImageDraw.Draw(base, "RGBA")
        for x in range(0, W, 64):
            draw.line((x, 0, x, H), fill=(43, 117, 184, 13), width=1)
        for y in range(0, H, 64):
            draw.line((0, y, W, y), fill=(43, 117, 184, 13), width=1)
        for ray_index in range(7):
            y = int(125 + ray_index * 88 + 11 * sin((frame_index / 24 * 6.283) + ray_index))
            x1 = ((frame_index * 22 + ray_index * 191) % (W + 500)) - 500
            x2 = x1 + 185 + ray_index * 10
            draw.line((x1, y, x2, y), fill=(35, 155, 255, 30), width=2)
            draw.ellipse((x2 - 3, y - 3, x2 + 3, y + 3), fill=(77, 220, 255, 100))
        frames.append(base.convert("RGB"))
    frames[0].save(
        BACKGROUND,
        save_all=True,
        append_images=frames[1:],
        duration=90,
        loop=0,
        optimize=True,
    )


def rgb(value):
    return RGBColor(*value)


def add_text(slide, text, x, y, w, h, size=18, color=PALE, bold=False,
             font="Aptos", align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE):
    shape = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    frame = shape.text_frame
    frame.clear()
    frame.word_wrap = True
    frame.margin_left = Inches(0.02)
    frame.margin_right = Inches(0.02)
    frame.margin_top = Inches(0.02)
    frame.margin_bottom = Inches(0.02)
    frame.vertical_anchor = valign
    paragraph = frame.paragraphs[0]
    paragraph.alignment = align
    paragraph.space_after = Pt(0)
    run = paragraph.add_run()
    run.text = text
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = rgb(color)
    return shape


def add_rect(slide, x, y, w, h, fill=PANEL, line=None, radius=False, transparency=0):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE
    shape = slide.shapes.add_shape(shape_type, Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.solid()
    shape.fill.fore_color.rgb = rgb(fill)
    shape.fill.transparency = transparency
    if line is None:
        shape.line.fill.background()
    else:
        shape.line.color.rgb = rgb(line)
        shape.line.width = Pt(1)
    if radius:
        shape.adjustments[0] = 0.08
    return shape


def add_line(slide, x1, y1, x2, y2, color=BLUE, width=1.5, arrow=False):
    line = slide.shapes.add_connector(
        MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2)
    )
    line.line.color.rgb = rgb(color)
    line.line.width = Pt(width)
    if arrow:
        head = slide.shapes.add_shape(
            MSO_SHAPE.ISOSCELES_TRIANGLE,
            Inches(x2 - 0.09), Inches(y2 - 0.09), Inches(0.18), Inches(0.18),
        )
        head.rotation = 90
        head.fill.solid()
        head.fill.fore_color.rgb = rgb(color)
        head.line.fill.background()
    return line


def add_background(prs, slide, number, section):
    slide.shapes.add_picture(str(BACKGROUND), 0, 0, width=prs.slide_width, height=prs.slide_height)
    add_rect(slide, 0.48, 0.35, 0.08, 0.28, CYAN)
    add_text(slide, section.upper(), 0.68, 0.32, 7.2, 0.3, 10, CYAN, True)
    add_text(slide, f"{number:02d} / 10", 11.65, 0.32, 1.15, 0.3, 10, MUTED, True, align=PP_ALIGN.RIGHT)
    add_line(slide, 0.5, 0.75, 12.82, 0.75, (27, 66, 104), 0.7)


def add_title(slide, title, subtitle=None):
    add_text(slide, title, 0.65, 0.95, 11.9, 0.65, 30, PALE, True)
    if subtitle:
        add_text(slide, subtitle, 0.67, 1.62, 11.6, 0.42, 14, MUTED)


def add_bullet(slide, x, y, title, body, accent=CYAN, width=5.5):
    add_rect(slide, x, y + 0.07, 0.09, 0.48, accent)
    add_text(slide, title, x + 0.24, y, width - 0.24, 0.3, 17, PALE, True)
    add_text(slide, body, x + 0.24, y + 0.34, width - 0.24, 0.58, 12, MUTED, valign=MSO_ANCHOR.TOP)


def add_node(slide, x, y, w, h, title, detail, accent=BLUE):
    add_rect(slide, x, y, w, h, PANEL_ALT, accent, True)
    add_rect(slide, x, y, 0.055, h, accent)
    add_text(slide, title, x + 0.17, y + 0.12, w - 0.3, 0.34, 15, PALE, True)
    add_text(slide, detail, x + 0.17, y + 0.52, w - 0.3, h - 0.6, 10, MUTED, valign=MSO_ANCHOR.TOP)


def new_slide(prs, number, section):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_background(prs, slide, number, section)
    return slide


def build_deck():
    prs = Presentation()
    prs.slide_width = Inches(SLIDE_W)
    prs.slide_height = Inches(SLIDE_H)
    prs.core_properties.title = "Keamanan API pada Sistem Terdistribusi"
    prs.core_properties.subject = "API Security, OAuth 2.0, dan JWT"
    prs.core_properties.author = ""

    slide = new_slide(prs, 1, "Sistem Terdistribusi / Keamanan API")
    add_text(slide, "SISTEM TERDISTRIBUSI", 0.82, 1.35, 5.2, 0.34, 13, CYAN, True)
    add_text(slide, "Keamanan API", 0.78, 1.92, 8.6, 1.0, 43, PALE, True)
    add_text(slide, "OAuth 2.0  /  JWT", 0.82, 3.03, 7.6, 0.58, 25, BLUE, True)
    add_text(slide, "Mengamankan identitas, akses, dan pertukaran data\nantarlayanan yang saling terhubung.",
             0.84, 3.9, 7.5, 0.95, 18, MUTED, valign=MSO_ANCHOR.TOP)
    add_line(slide, 0.84, 5.45, 4.9, 5.45, CYAN, 2)
    add_text(slide, "MATA KULIAH", 0.84, 5.62, 1.55, 0.3, 10, MUTED, True)
    add_text(slide, "Sistem Terdistribusi", 2.35, 5.58, 3.7, 0.36, 13, PALE, True)
    add_text(slide, "01", 10.1, 5.4, 2.1, 1.25, 68, (25, 77, 130), True, align=PP_ALIGN.RIGHT)

    slide = new_slide(prs, 2, "Konteks")
    add_title(slide, "Mengapa keamanan API penting?", "API menjadi batas kepercayaan di antara klien, gateway, dan layanan.")
    add_bullet(slide, 0.8, 2.35, "Banyak titik masuk", "Setiap endpoint memperluas permukaan serangan.", CYAN, 5.6)
    add_bullet(slide, 0.8, 3.55, "Jaringan tidak otomatis tepercaya", "Lalu lintas antarlayanan tetap perlu autentikasi dan enkripsi.", BLUE, 5.6)
    add_bullet(slide, 6.75, 2.35, "Identitas tersebar", "Permintaan harus membawa konteks pengguna atau layanan yang jelas.", GREEN, 5.6)
    add_bullet(slide, 6.75, 3.55, "Dampak berantai", "Akses berlebih pada satu layanan dapat merambat ke layanan lain.", AMBER, 5.6)
    add_rect(slide, 0.82, 5.16, 11.55, 0.83, (8, 24, 42), (22, 75, 121), True)
    add_text(slide, "Tujuan: setiap permintaan terverifikasi, dibatasi, dan dapat diaudit.",
             1.1, 5.34, 10.9, 0.42, 17, PALE, True, align=PP_ALIGN.CENTER)

    slide = new_slide(prs, 3, "API Security")
    add_title(slide, "Lapisan dasar API Security", "Keamanan bukan satu kontrol; ia bekerja berlapis dari transport hingga operasi.")
    cards = [
        (0.82, 2.35, "IDENTITAS", "Autentikasi klien / pengguna", CYAN),
        (3.9, 2.35, "HAK AKSES", "Otorisasi dan least privilege", BLUE),
        (6.98, 2.35, "TRANSPORT", "HTTPS / TLS untuk data", GREEN),
        (10.06, 2.35, "INPUT", "Validasi skema dan ukuran", AMBER),
    ]
    for x, y, title, detail, accent in cards:
        add_node(slide, x, y, 2.45, 1.45, title, detail, accent)
    add_bullet(slide, 1.0, 4.45, "Batasi penyalahgunaan", "Rate limiting, kuota, dan batas waktu", CYAN, 5.2)
    add_bullet(slide, 6.85, 4.45, "Buat aktivitas terlihat", "Log terstruktur, metrik, dan alert", BLUE, 5.2)
    add_text(slide, "Autentikasi menjawab “siapa?”  |  Otorisasi menjawab “boleh melakukan apa?”",
             1.0, 6.0, 11.2, 0.4, 15, PALE, True, align=PP_ALIGN.CENTER)

    slide = new_slide(prs, 4, "OAuth 2.0")
    add_title(slide, "OAuth 2.0: delegasi akses", "Kerangka otorisasi untuk memberi akses terbatas tanpa membagikan kata sandi pengguna.")
    actors = [
        (0.82, "RESOURCE OWNER", "Pengguna yang memiliki data", CYAN),
        (3.95, "CLIENT", "Aplikasi yang meminta akses", BLUE),
        (7.08, "AUTHORIZATION SERVER", "Autentikasi dan penerbitan token", GREEN),
        (10.2, "RESOURCE SERVER", "API yang melindungi data", AMBER),
    ]
    for x, title, detail, accent in actors:
        add_node(slide, x, 2.45, 2.35, 1.55, title, detail, accent)
    add_line(slide, 3.17, 3.18, 3.85, 3.18, CYAN, 1.7, True)
    add_line(slide, 6.3, 3.18, 6.98, 3.18, BLUE, 1.7, True)
    add_line(slide, 9.43, 3.18, 10.1, 3.18, GREEN, 1.7, True)
    add_text(slide, "izin", 3.25, 2.84, 0.55, 0.22, 9, MUTED, align=PP_ALIGN.CENTER)
    add_text(slide, "grant", 6.42, 2.84, 0.5, 0.22, 9, MUTED, align=PP_ALIGN.CENTER)
    add_text(slide, "token", 9.55, 2.84, 0.5, 0.22, 9, MUTED, align=PP_ALIGN.CENTER)
    add_rect(slide, 1.2, 4.72, 10.9, 0.95, (8, 24, 42), (22, 75, 121), True)
    add_text(slide, "Token akses membawa hak terbatas; API memvalidasinya pada setiap permintaan.",
             1.5, 4.96, 10.3, 0.45, 16, PALE, True, align=PP_ALIGN.CENTER)
    add_text(slide, "Catatan: OAuth 2.0 mengatur otorisasi. Untuk login / identitas pengguna, gunakan OpenID Connect.",
             1.0, 6.03, 11.3, 0.43, 12, MUTED, align=PP_ALIGN.CENTER)

    slide = new_slide(prs, 5, "OAuth 2.0 / Authorization Code + PKCE")
    add_title(slide, "Alur Authorization Code + PKCE", "Pola yang disarankan untuk aplikasi web dan mobile publik.")
    xs = [0.85, 3.92, 7.0, 10.07]
    labels = [
        ("CLIENT", "Buat code_verifier\ndan code_challenge", CYAN),
        ("BROWSER", "Pengguna memberi\nconsent", BLUE),
        ("AUTH SERVER", "Validasi PKCE, terbitkan\nauthorization code", GREEN),
        ("RESOURCE API", "Validasi access token\ndan layani permintaan", AMBER),
    ]
    for x, (title, detail, accent) in zip(xs, labels):
        add_node(slide, x, 2.2, 2.3, 1.15, title, detail, accent)
    add_line(slide, 3.15, 2.55, 3.84, 2.55, CYAN, 1.5, True)
    add_line(slide, 6.22, 2.55, 6.92, 2.55, BLUE, 1.5, True)
    add_line(slide, 9.3, 2.55, 9.99, 2.55, GREEN, 1.5, True)
    flow = [
        ("1", "Redirect ke authorization endpoint dengan challenge dan state."),
        ("2", "Pengguna autentikasi dan menyetujui scope yang diminta."),
        ("3", "Client menukar code + verifier; server memverifikasi PKCE."),
        ("4", "Client mengirim access token ke API melalui HTTPS."),
    ]
    for i, (n, text) in enumerate(flow):
        y = 3.78 + i * 0.55
        add_rect(slide, 1.05, y + 0.03, 0.36, 0.34, (10, 44, 75), (39, 130, 205), True)
        add_text(slide, n, 1.05, y + 0.025, 0.36, 0.34, 11, CYAN, True, align=PP_ALIGN.CENTER)
        add_text(slide, text, 1.58, y, 10.5, 0.4, 13, PALE)
    add_text(slide, "state membantu mitigasi CSRF pada alur redirect; jangan menaruh access token di URL.",
             1.05, 6.1, 11.1, 0.36, 11, MUTED, align=PP_ALIGN.CENTER)

    slide = new_slide(prs, 6, "OAuth 2.0 / Token")
    add_title(slide, "Access token dan refresh token", "Pisahkan token untuk akses API dari mekanisme memperpanjang sesi.")
    add_node(slide, 0.95, 2.3, 5.25, 2.0, "ACCESS TOKEN", "Dikirim ke resource server\nBerumur pendek dan dibatasi scope\nJangan gunakan untuk tujuan lain", CYAN)
    add_node(slide, 7.1, 2.3, 5.25, 2.0, "REFRESH TOKEN", "Hanya ke authorization server\nDigunakan untuk memperoleh access token baru\nSimpan lebih ketat; rotasi / pencabutan", BLUE)
    add_line(slide, 6.22, 3.3, 7.0, 3.3, CYAN, 1.8, True)
    add_text(slide, "dipakai untuk", 6.23, 2.95, 0.75, 0.27, 9, MUTED, align=PP_ALIGN.CENTER)
    add_rect(slide, 1.0, 5.0, 11.3, 0.9, (8, 24, 42), (22, 75, 121), True)
    add_text(slide, "Scope membatasi jenis akses. Audience membatasi API tujuan.",
             1.25, 5.2, 10.8, 0.42, 17, PALE, True, align=PP_ALIGN.CENTER)
    add_text(slide, "Token bukan bukti bahwa semua permintaan aman: API tetap memeriksa hak akses dan konteksnya.",
             1.1, 6.18, 11.0, 0.34, 11, MUTED, align=PP_ALIGN.CENTER)

    slide = new_slide(prs, 7, "JWT")
    add_title(slide, "JWT: format token yang ringkas", "JSON Web Token umumnya dikirim sebagai tiga segmen Base64URL yang dipisahkan titik.")
    segments = [("HEADER", "alg, typ", BLUE), ("PAYLOAD", "claims", CYAN), ("SIGNATURE", "integritas", GREEN)]
    x = 1.0
    widths = [2.65, 2.65, 2.85]
    for (title, detail, accent), width in zip(segments, widths):
        add_rect(slide, x, 2.35, width, 1.15, PANEL_ALT, accent, True)
        add_text(slide, title, x + 0.12, 2.53, width - 0.24, 0.3, 14, accent, True, align=PP_ALIGN.CENTER)
        add_text(slide, detail, x + 0.12, 2.91, width - 0.24, 0.3, 12, PALE, align=PP_ALIGN.CENTER)
        x += width + 0.33
        if title != "SIGNATURE":
            add_text(slide, ".", x - 0.27, 2.64, 0.22, 0.35, 22, MUTED, True, align=PP_ALIGN.CENTER)
    claims = [
        ("iss", "penerbit"), ("sub", "subjek"), ("aud", "penerima"),
        ("exp", "waktu kedaluwarsa"), ("iat", "waktu diterbitkan"), ("scope", "hak akses"),
    ]
    for i, (key, meaning) in enumerate(claims):
        col, row = i % 3, i // 3
        x, y = 1.05 + col * 3.78, 4.18 + row * 0.78
        add_text(slide, key, x, y, 0.9, 0.31, 14, CYAN, True)
        add_text(slide, meaning, x + 0.95, y, 2.55, 0.31, 13, PALE)
        add_line(slide, x, y + 0.39, x + 3.3, y + 0.39, (23, 62, 96), 0.6)
    add_text(slide, "JWT bertanda tangan bukan terenkripsi: payload dapat dibaca oleh pemegang token.",
             1.1, 6.05, 11.1, 0.4, 13, AMBER, True, align=PP_ALIGN.CENTER)

    slide = new_slide(prs, 8, "Validasi JWT")
    add_title(slide, "Validasi JWT di resource server", "Jangan percaya isi token sebelum seluruh pemeriksaan berhasil.")
    checks = [
        ("1", "Verifikasi tanda tangan", "Gunakan kunci tepercaya; tolak algoritma yang tidak diizinkan.", CYAN),
        ("2", "Periksa issuer dan audience", "Token harus diterbitkan pihak yang benar untuk API ini.", BLUE),
        ("3", "Periksa waktu", "Validasi exp dan nbf; toleransi clock skew harus kecil.", GREEN),
        ("4", "Terapkan otorisasi", "Cocokkan scope / role dengan aksi dan resource yang diminta.", AMBER),
    ]
    for i, (n, title, detail, accent) in enumerate(checks):
        y = 2.22 + i * 0.87
        add_rect(slide, 0.95, y, 0.48, 0.48, (10, 44, 75), accent, True)
        add_text(slide, n, 0.95, y, 0.48, 0.48, 14, accent, True, align=PP_ALIGN.CENTER)
        add_text(slide, title, 1.72, y - 0.01, 3.5, 0.34, 16, PALE, True)
        add_text(slide, detail, 5.2, y - 0.01, 6.85, 0.48, 12, MUTED)
        if i < 3:
            add_line(slide, 1.18, y + 0.52, 1.18, y + 0.82, (24, 68, 106), 1)
    add_rect(slide, 1.0, 5.95, 11.2, 0.5, (54, 35, 19), (145, 91, 33), True)
    add_text(slide, "Gunakan HTTPS; jangan mencatat token utuh di log atau mengirimkannya ke URL.",
             1.2, 6.02, 10.8, 0.34, 12, AMBER, True, align=PP_ALIGN.CENTER)

    slide = new_slide(prs, 9, "Risiko Umum")
    add_title(slide, "Kesalahan umum dan mitigasinya", "Sebagian besar insiden berawal dari validasi atau penyimpanan yang keliru.")
    rows = [
        ("Token terlalu lama", "Gunakan access token berumur pendek; rencanakan pencabutan."),
        ("Audience tidak diperiksa", "Tolak token yang tidak ditujukan untuk API ini."),
        ("Algoritma diterima tanpa batas", "Gunakan allowlist algoritma dan verifikasi tanda tangan."),
        ("Refresh token terekspos", "Simpan dengan aman; rotasi dan deteksi penggunaan ulang."),
        ("Secret di aplikasi publik", "Jangan tanam client secret di aplikasi browser / mobile."),
    ]
    add_text(slide, "RISIKO", 1.0, 2.16, 3.25, 0.3, 10, CYAN, True)
    add_text(slide, "PRAKTIK YANG LEBIH AMAN", 4.8, 2.16, 7.4, 0.3, 10, CYAN, True)
    for i, (risk, fix) in enumerate(rows):
        y = 2.62 + i * 0.66
        if i % 2 == 0:
            add_rect(slide, 0.88, y - 0.05, 11.55, 0.57, (9, 20, 34), radius=True)
        add_text(slide, risk, 1.05, y, 3.55, 0.32, 13, RED, True)
        add_text(slide, fix, 4.8, y, 7.25, 0.32, 12, PALE)
    add_text(slide, "Prinsip: minimalkan masa berlaku, hak akses, dan paparan kredensial.",
             1.1, 6.15, 11.1, 0.36, 14, GREEN, True, align=PP_ALIGN.CENTER)

    slide = new_slide(prs, 10, "Penutup")
    add_text(slide, "RANGKUMAN", 0.9, 1.25, 3.0, 0.3, 12, CYAN, True)
    add_text(slide, "Akses yang aman\ndimulai dari batas\nyang jelas.", 0.85, 1.85, 7.2, 2.05, 34, PALE, True, valign=MSO_ANCHOR.TOP)
    takeaways = [
        ("OAuth 2.0", "delegasikan akses dengan scope terbatas"),
        ("JWT", "verifikasi tanda tangan dan claims penting"),
        ("API", "otorisasi setiap aksi, bukan hanya login"),
    ]
    for i, (title, detail) in enumerate(takeaways):
        y = 4.42 + i * 0.55
        add_rect(slide, 0.9, y + 0.05, 0.08, 0.32, [CYAN, BLUE, GREEN][i])
        add_text(slide, title, 1.15, y, 1.8, 0.38, 13, PALE, True)
        add_text(slide, detail, 3.15, y, 5.1, 0.38, 12, MUTED)
    add_line(slide, 9.1, 2.1, 9.1, 5.7, (29, 86, 136), 1.2)
    add_text(slide, "Diskusi", 9.55, 3.05, 2.6, 0.62, 25, CYAN, True)
    add_text(slide, "Pertanyaan?", 9.58, 3.72, 2.4, 0.4, 15, MUTED)
    add_text(slide, "Sistem Terdistribusi", 0.9, 6.48, 4.3, 0.32, 11, MUTED, True)

    prs.save(OUTPUT)
    return OUTPUT


if __name__ == "__main__":
    build_background()
    path = build_deck()
    print(f"Created {path}")