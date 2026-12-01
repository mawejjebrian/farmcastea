// Private FARMCAST EA field-observation administration API.
const json = (res, status, body) => res.status(status).json(body);
const env = (name) => (process.env[name] || "").trim();
const base = () => env("SUPABASE_URL").replace(/\/$/, "");
function backendKey() { return env("SUPABASE_SECRET_KEY") || env("SUPABASE_SERVICE_ROLE_KEY"); }
async function requireAdmin(req) {
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token || !env("SUPABASE_URL") || !env("SUPABASE_ANON_KEY") || !backendKey()) return null;
  const response = await fetch(base() + "/auth/v1/user", { headers: { apikey: env("SUPABASE_ANON_KEY"), Authorization: "Bearer " + token } });
  if (!response.ok) return null;
  const user = await response.json();
  const allowlist = env("FARMCAST_ADMIN_EMAILS").split(",").map(v => v.trim().toLowerCase()).filter(Boolean);
  return user.email && user.email_confirmed_at != null && allowlist.includes(user.email.toLowerCase()) ? user : null;
}
async function readObservations(offset, limit) {
  const key = backendKey();
  const headers = { apikey: key, ...(key.startsWith("sb_secret_") ? {} : { Authorization: "Bearer " + key }), Prefer: "count=exact", Range: offset + "-" + (offset + limit - 1) };
  const select = "id,farmer_code,country,sub_county,crop,issue_type,severity,rainfall_observed,comments,latitude,longitude,observation_consent_at,created_at";
  const response = await fetch(base() + "/rest/v1/observations?select=" + encodeURIComponent(select) + "&order=created_at.desc", { headers });
  const raw = await response.text();
  let data; try { data = raw ? JSON.parse(raw) : []; } catch { throw new Error("Database returned an unreadable response."); }
  if (!response.ok) throw new Error((data && data.message) || "Database request failed.");
  const range = response.headers.get("content-range") || "";
  const total = Number((range.split("/")[1] || "").trim());
  return { observations: data, total: Number.isFinite(total) ? total : data.length };
}
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return json(res, 405, { error: "Method not allowed." }); }
  if (!await requireAdmin(req)) return json(res, 401, { error: "Sign in with an approved FARMCAST EA administrator account." });
  try {
    const page = Math.max(1, Math.min(10000, Number.parseInt(req.query?.page || "1", 10) || 1));
    const limit = Math.max(1, Math.min(100, Number.parseInt(req.query?.limit || "50", 10) || 50));
    const result = await readObservations((page - 1) * limit, limit);
    return json(res, 200, { ...result, page, limit, pages: Math.ceil(result.total / limit) });
  } catch (error) {
    console.error("FARMCAST EA observations API error:", error.message);
    return json(res, 500, { error: "Observations could not be loaded. Check server configuration and logs." });
  }
}
