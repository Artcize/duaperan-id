// Langkah 2 login: tukar kode GitHub dengan token, cek daftar editor, kirim token ke halaman /admin.
function page(provider, status, payload) {
  const msg = `authorization:${provider}:${status}:${JSON.stringify(payload)}`;
  const safe = JSON.stringify(msg).replace(/</g, "\\u003c");
  return `<!doctype html><meta charset="utf-8"><title>Login</title>
<p style="font-family:sans-serif">${status === "success" ? "Login berhasil, jendela ini akan menutup..." : "Login gagal. Tutup jendela ini."}</p>
<script>
(function () {
  var msg = ${safe};
  function receive(e) { window.opener.postMessage(msg, e.origin); window.removeEventListener("message", receive, false); }
  window.addEventListener("message", receive, false);
  window.opener && window.opener.postMessage("authorizing:${provider}", "*");
})();
</script>`;
}

export default async function handler(req, res) {
  const { code, state } = req.query;
  const cookie = (req.headers.cookie || "").split(";").map((s) => s.trim()).find((s) => s.startsWith("oauth_state="));
  const saved = cookie ? cookie.split("=")[1] : null;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Set-Cookie", "oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=0");

  if (!code || !state || !saved || state !== saved) {
    res.status(400).send(page("github", "error", { message: "State tidak cocok. Coba login ulang." }));
    return;
  }
  try {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });
    const data = await tokenRes.json();
    if (!data.access_token) throw new Error(data.error_description || "Gagal mengambil token GitHub.");

    // Opsional: batasi hanya akun GitHub tertentu (pisahkan koma), mis. "budi,siti"
    const allowed = (process.env.ALLOWED_GITHUB_USERS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    if (allowed.length) {
      const u = await (await fetch("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${data.access_token}`, "User-Agent": "duaperan-cms" },
      })).json();
      if (!u.login || !allowed.includes(String(u.login).toLowerCase())) {
        res.status(403).send(page("github", "error", { message: "Akun GitHub ini bukan editor." }));
        return;
      }
    }
    res.status(200).send(page("github", "success", { token: data.access_token, provider: "github" }));
  } catch (err) {
    res.status(500).send(page("github", "error", { message: String(err.message || err) }));
  }
}
