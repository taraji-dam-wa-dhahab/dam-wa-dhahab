// DAM WA DHAHAB publish endpoint, adapted from package 4.2 to the approved
// 4.4-4.8 schema (dw_content_items: id/type/status/title/summary/image/body).
// Deploy with JWT verification enabled. No service-role key is used: the
// caller's own JWT is checked against dw_admins (active) and the write goes
// through Row Level Security as that admin.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  const auth = req.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ")) return reply({ error: "Authentication required" }, 401);

  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  if (!url || !anon) return reply({ error: "Server configuration incomplete" }, 500);

  const caller = createClient(url, anon, {
    global: { headers: { Authorization: auth } },
    auth: { persistSession: false },
  });
  const { data: userData, error: userError } = await caller.auth.getUser();
  if (userError || !userData.user) return reply({ error: "Invalid session" }, 401);

  const { data: membership, error: membershipError } = await caller
    .from("dw_admins").select("user_id,role,active")
    .eq("user_id", userData.user.id).eq("active", true).maybeSingle();
  if (membershipError) return reply({ error: "Admin access check failed" }, 500);
  if (!membership) return reply({ error: "Admin access required" }, 403);

  let input: Record<string, unknown>;
  try { input = await req.json(); } catch { return reply({ error: "Invalid JSON" }, 400); }
  const id = String(input.id ?? input.slug ?? "").trim().toLowerCase();
  const title = String(input.title ?? "").trim();
  const type = String(input.type ?? input.content_type ?? "news");
  const status = String(input.status ?? "draft");
  const body = String(input.body ?? "");
  const summary = String(input.summary ?? "");
  const image = String(input.image ?? input.image_url ?? "").trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || id.length > 120)
    return reply({ error: "id must use lowercase letters, numbers and hyphens" }, 400);
  if (title.length < 3 || title.length > 180) return reply({ error: "Title must be 3-180 characters" }, 400);
  if (!["news", "announcement", "sponsor"].includes(type)) return reply({ error: "Invalid type" }, 400);
  if (!["draft", "published"].includes(status)) return reply({ error: "Invalid status" }, 400);
  if (summary.length > 500 || body.length > 50000) return reply({ error: "Content exceeds allowed length" }, 400);
  if (image && !/^https:\/\//.test(image)) return reply({ error: "image must be an https URL" }, 400);

  const record = { id, type, status, title, summary, image, body, updated_at: new Date().toISOString() };
  const { data, error } = await caller.from("dw_content_items")
    .upsert(record, { onConflict: "id" })
    .select("id,type,status,title,updated_at").single();
  if (error) return reply({ error: "Content could not be saved", detail: error.message }, 400);
  return reply({ ok: true, item: data });
});
