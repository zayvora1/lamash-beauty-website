// Cloudflare Pages Function: POST /api/bookings
// Stores booking requests in Neon. DATABASE_URL must be set as an
// encrypted Cloudflare secret — never commit it to GitHub.
export async function onRequestPost({ request, env }) {
  if (!env.DATABASE_URL) {
    return Response.json({ ok: false, error: "database_not_configured" }, { status: 503 });
  }
  let body;
  try { body = await request.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const { full_name, whatsapp, service, preferred_time } = body || {};
  if (!full_name || !service) return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });

  const url = new URL(env.DATABASE_URL);
  const endpoint = `https://${url.hostname}/sql`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Neon-Connection-String": env.DATABASE_URL },
    body: JSON.stringify({
      query: "insert into bookings (full_name, whatsapp, service, preferred_time) values ($1,$2,$3,$4) returning id",
      params: [full_name, whatsapp || null, service, preferred_time || null],
    }),
  });
  if (!res.ok) return Response.json({ ok: false, error: "db_error" }, { status: 502 });
  const data = await res.json();
  return Response.json({ ok: true, id: data.rows?.[0]?.id ?? null });
}
