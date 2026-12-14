import { HELP_LINES } from '@/lib/config';

export const dynamic = 'force-dynamic';

const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Ditangguhkan | Ruang Berani</title>
<style>
  :root{--navy:#0b2a6f;--red:#e31b23;--bg:#f4f7ff;--ink:#10265e;--muted:#5a6a91;--line:#cdd8f0;--card:#fff;--radius:18px;--shadow:0 10px 30px rgba(11,42,111,.12)}
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--bg);line-height:1.6;min-height:100vh;display:flex;flex-direction:column}
  header{background:var(--navy);color:#fff;padding:18px 24px;display:flex;align-items:center;gap:14px}
  header img{width:44px;height:44px;border-radius:50%;object-fit:cover}
  header strong{font-size:1.05rem;letter-spacing:.02em}
  main{flex:1;display:flex;align-items:center;justify-content:center;padding:40px 20px}
  .card{background:var(--card);border-radius:var(--radius);box-shadow:var(--shadow);padding:clamp(24px,5vw,48px);max-width:640px;width:100%;text-align:center}
  .eyebrow{font-weight:700;letter-spacing:.14em;font-size:.85rem;color:var(--navy);margin:0 0 8px}
  h1{font-family:Georgia,"Times New Roman",serif;color:var(--navy);font-size:clamp(1.8rem,5vw,2.6rem);line-height:1.15;margin:0 0 .5em}
  .rule{display:block;width:90px;height:3px;background:var(--red);margin:14px auto 22px}
  p{margin:.6em 0}
  .help{background:#fff7f7;border:1px solid var(--line);border-radius:14px;padding:18px 20px;margin-top:24px;text-align:left}
  .help strong{color:var(--red)}
  .help ul{margin:.5em 0;padding-left:1.2em}
  .help li{margin:.3em 0}
  a.btn{display:inline-block;margin-top:22px;background:var(--red);color:#fff;font-weight:700;border-radius:999px;padding:12px 26px;text-decoration:none}
  .note{color:var(--muted);font-size:.9rem;margin-top:20px}
  footer{padding:18px 24px;text-align:center;color:var(--muted);font-size:.85rem}
</style>
</head>
<body>
<header>
  <img src="/icon.jpg" alt="Logo Ruang Berani" width="44" height="44" />
  <strong>Ruang Berani</strong>
</header>
<main>
  <div class="card">
    <p class="eyebrow">PENGUMUMAN</p>
    <h1>Situs Ditangguhkan</h1>
    <span class="rule"></span>
    <p>FUSTAGEN Studio.Co menangguhkan situs ini sebagai sanksi keterlambatan pembayaran, setelah pembayaran diselesaikan kami akan segera kembali.</p>
    <p>Terima kasih atas kesabaranmu.</p>
    <div class="help">
      <strong>Butuh bantuan sekarang?</strong>
      <ul>
        ${HELP_LINES.map((h) => `<li>${h.name}: ${h.detail}</li>`).join('')}
      </ul>
      <p>Jika kamu atau orang lain dalam bahaya langsung, segera hubungi orang dewasa yang kamu percaya atau layanan darurat setempat.</p>
    </div>
    <a class="btn" href="/staff/login">Akses Staf</a>
    <p class="note">Halaman ini akan dimuat ulang secara otomatis saat layanan kembali normal.</p>
  </div>
</main>
<footer>&copy; Ruang Berani</footer>
<script>setTimeout(function(){location.reload()},60000);</script>
</body>
</html>`;

export function GET() {
  return new Response(html, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Retry-After': '300',
    },
  });
}
