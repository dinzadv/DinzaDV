// Edge Function "dz": toda la lógica de pedidos y del panel de DinzaDV.
// Las tablas están cerradas con RLS: solo esta función (service_role) puede leerlas.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const BUCKET = "comprobantes";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Max-Age": "86400",
};

const CFG = {
  warrantyDays: 10, extraPer100: 60, extraMax: 600, maxNegotiationTries: 2,
  types: {
    addons: { name: "Add-On", full: "Comisión de Add-Ons", base: 350 },
    web: { name: "Web", full: "Comisión de Web", base: 500 },
    modelo3d: { name: "Modelo 3D", full: "Comisión de Modelo 3D", base: 250 },
    discordbot: { name: "Bot de Discord", full: "Comisión de Bots De Discord", base: 400 },
  } as Record<string, { name: string; full: string; base: number }>,
};

class HttpErr extends Error { status: number; constructor(status: number, msg: string) { super(msg); this.status = status; } }
const err = (s: number, m: string) => new HttpErr(s, m);
const now = () => new Date().toISOString();
// deno-lint-ignore no-explicit-any
type O = any;
const log = (o: O, t: string) => { o.history.push({ at: now(), text: t }); };
const str = (v: unknown, max: number) => typeof v === "string" ? v.trim().slice(0, max) : "";
const int = (v: unknown) => { const n = typeof v === "string" ? parseFloat(v.replace(",", ".")) : (v as number); return Number.isFinite(n) ? Math.round(n) : NaN; };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COUPON_RE = /^[A-Za-z0-9_-]{3,20}$/;
const isoDay = /^\d{4}-\d{2}-\d{2}$/;
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const rnd = (n: number) => crypto.getRandomValues(new Uint8Array(n));
const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
const sha = async (s: string) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))));
const newKey = () => hex(rnd(16));
const newId = () => { let s = "DZ-"; for (const b of rnd(5)) s += ALPHA[b % ALPHA.length]; return s; };

function checkFields(b: O) {
  const title = str(b.title, 60), details = str(b.details, 600), email = str(b.email, 120).toLowerCase();
  if (title.length < 3) throw err(400, "Escribe un título de al menos 3 letras.");
  if (details.length < 15) throw err(400, "Cuéntanos un poco más: mínimo 15 caracteres.");
  if (!EMAIL_RE.test(email)) throw err(400, "Escribe un correo electrónico válido.");
  return { title, details, email };
}

/* ---------- filas <-> objeto ---------- */
const fromRow = (r: O): O => ({
  id: r.id, keyHash: r.key_hash, type: r.type, title: r.title, details: r.details, email: r.email, status: r.status,
  rejectReason: r.reject_reason, createdAt: r.created_at, base: r.base, extra: r.extra, evalPrice: r.eval_price,
  customPrice: r.custom_price, coupon: r.coupon, neg: r.neg, proof: r.proof, invoice: r.invoice, delivery: r.delivery,
  delay: r.delay, cancel: r.cancel, edited: r.edited, history: r.history, etaDays: r.eta_days, dueAt: r.due_at,
});
const toRow = (o: O): O => ({
  title: o.title, details: o.details, email: o.email, status: o.status, reject_reason: o.rejectReason || "",
  base: o.base, extra: o.extra, eval_price: o.evalPrice, custom_price: !!o.customPrice, coupon: o.coupon || null,
  neg: o.neg, proof: o.proof, invoice: o.invoice || null, delivery: o.delivery || null, delay: o.delay || null,
  cancel: o.cancel || null, edited: o.edited || null, history: o.history,
  eta_days: o.etaDays ?? null, due_at: o.dueAt || null,
});
async function getOrder(id: string): Promise<O | null> {
  const { data, error } = await sb.from("orders").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? fromRow(data) : null;
}
async function saveOrder(o: O) {
  const { error } = await sb.from("orders").update(toRow(o)).eq("id", o.id);
  if (error) throw error;
}

/* ---------- cupones ---------- */
const couponExpired = (c: O) => !c.permanent && c.expires_at && Date.parse(c.expires_at) < Date.now();
const couponFull = (c: O) => c.max_uses != null && (c.uses || 0) >= c.max_uses;
const couponView = (c: O) => ({
  code: c.label, key: c.code, pct: c.pct, permanent: !!c.permanent, expiresAt: c.permanent ? null : c.expires_at,
  createdAt: c.created_at, uses: c.uses || 0, maxUses: c.max_uses == null ? null : c.max_uses,
  expired: !!couponExpired(c), soldOut: !!couponFull(c),
});
async function releaseCoupon(o: O) {
  if (!o.coupon) return;
  const code = String(o.coupon.code).toUpperCase();
  const { data } = await sb.from("coupons").select("uses").eq("code", code).maybeSingle();
  if (data && data.uses > 0) await sb.from("coupons").update({ uses: data.uses - 1 }).eq("code", code).eq("uses", data.uses);
}

/* ---------- precios y vistas ---------- */
function pricing(o: O) {
  const disc = o.coupon ? Math.round(o.evalPrice * o.coupon.pct / 100) : 0, sub = o.evalPrice - disc, negotiated = o.neg.price != null;
  return { base: o.base, extra: o.extra, evalPrice: o.evalPrice, custom: !!o.customPrice, disc, sub, negotiated, total: negotiated ? o.neg.price : sub };
}
function invoiceOf(o: O) {
  if (!o.invoice) return null;
  const p = pricing(o), t = CFG.types[o.type];
  return {
    no: o.invoice.no, issuedAt: o.invoice.issuedAt, warranty: o.invoice.warranty, id: o.id, type: o.type, typeName: t.name,
    title: o.title, details: o.details, base: p.base, extra: p.extra, coupon: o.coupon ? o.coupon.code : "", pct: o.coupon ? o.coupon.pct : 0,
    disc: p.disc, negotiated: p.negotiated, assigned: !!o.customPrice, eval: p.evalPrice, total: p.total,
  };
}
const publicView = (o: O) => ({
  id: o.id, type: o.type, title: o.title, details: o.details, email: o.email, status: o.status, createdAt: o.createdAt,
  rejectReason: o.rejectReason || "", coupon: o.coupon, price: pricing(o),
  neg: { state: o.neg.state, tries: o.neg.tries, offer: o.neg.offer, counter: o.neg.counter, price: o.neg.price },
  proof: { state: o.proof.state, note: o.proof.note || "" },
  delivery: o.status === "delivered" ? { link: o.delivery.link, at: o.delivery.at } : null,
  invoice: o.status === "delivered" ? invoiceOf(o) : null, delay: o.delay || null, cancel: o.cancel || null,
  due: o.status === "in_progress" ? (o.dueAt || null) : null, etaDays: o.etaDays ?? null,
});
const adminView = (o: O) => ({
  id: o.id, type: o.type, typeName: CFG.types[o.type].full, title: o.title, details: o.details, email: o.email, status: o.status,
  createdAt: o.createdAt, rejectReason: o.rejectReason || "", coupon: o.coupon, price: pricing(o), neg: o.neg,
  proof: { state: o.proof.state, note: o.proof.note || "", at: o.proof.at || null, amount: o.proof.amount || null, has: !!o.proof.path },
  delivery: o.delivery || null, invoice: invoiceOf(o), delay: o.delay || null, cancel: o.cancel || null, edited: o.edited || null, history: o.history,
  due: o.dueAt || null, etaDays: o.etaDays ?? null,
});

/* ---------- límites de uso (por IP, guardada como hash) ---------- */
async function tooMany(kind: string, ipHash: string, max: number, windowMin: number) {
  const since = new Date(Date.now() - windowMin * 60000).toISOString();
  const { count } = await sb.from("rate_events").select("id", { count: "exact", head: true }).eq("kind", kind).eq("ip_hash", ipHash).gte("at", since);
  return (count ?? 0) >= max;
}
const addEvent = async (kind: string, ipHash: string) => { await sb.from("rate_events").insert({ kind, ip_hash: ipHash }); };
async function cleanup() {
  if (Math.random() > 0.05) return;
  await sb.from("rate_events").delete().lt("at", new Date(Date.now() - 24 * 3600e3).toISOString());
  await sb.from("admin_sessions").delete().lt("expires_at", now());
}

/* ---------- comprobantes (Storage) ---------- */
const removeFile = async (path?: string | null) => { if (path) await sb.storage.from(BUCKET).remove([path]); };
function sniff(b: Uint8Array): { mime: string; ext: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { mime: "image/png", ext: "png" };
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return { mime: "image/gif", ext: "gif" };
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return { mime: "image/webp", ext: "webp" };
  return null;
}

/* ---------- API pública de pedidos ---------- */
async function orders(method: string, path: string, b: O, ipHash: string) {
  const [p, qs] = String(path || "").split("?");
  const parts = p.split("/").filter(Boolean);
  b = b || {};
  if (!parts.length && method === "POST") {
    if (await tooMany("order", ipHash, 8, 60)) throw err(429, "Demasiados pedidos seguidos. Inténtalo más tarde.");
    const type = str(b.type, 20);
    if (!CFG.types[type]) throw err(400, "Tipo de comisión no válido.");
    const { title, details, email } = checkFields(b);
    const base = CFG.types[type].base, extra = Math.min(Math.floor(details.length / 100) * CFG.extraPer100, CFG.extraMax);
    const key = newKey(), keyHash = await sha(key);
    const o: O = {
      id: "", type, title, details, email, status: "pending", createdAt: now(), base, extra, evalPrice: base + extra, coupon: null,
      neg: { state: "none", tries: 0, offer: null, counter: null, price: null }, proof: { state: "none", path: null }, invoice: null, delivery: null, history: [],
    };
    log(o, "Pedido enviado por " + email);
    for (let i = 0; i < 5; i++) {
      o.id = newId();
      const { error } = await sb.from("orders").insert({ id: o.id, key_hash: keyHash, type: o.type, ...toRow(o) });
      if (!error) { await addEvent("order", ipHash); return { key, order: publicView(o) }; }
      if (error.code !== "23505") throw error;
    }
    throw err(500, "No se pudo crear el pedido. Inténtalo de nuevo.");
  }
  const o = parts[0] ? await getOrder(parts[0]) : null;
  const given = method === "GET" ? new URLSearchParams(qs || "").get("key") : b.key;
  if (!o || typeof given !== "string" || (await sha(given)) !== o.keyHash) throw err(404, "Pedido no encontrado.");
  if (method === "GET" && parts.length === 1) return { order: publicView(o) };
  if (method !== "POST") throw err(405, "Método no permitido");
  const action = parts[1], done = async () => { await saveOrder(o); return { order: publicView(o) }; };

  if (action === "cancel") {
    if (o.status !== "pending" && o.status !== "approved") throw err(409, "Este pedido ya no se puede cancelar.");
    await releaseCoupon(o); o.status = "cancelled"; log(o, "El cliente canceló el pedido"); return done();
  }
  if (action === "coupon") {
    if (o.status !== "approved") throw err(409, "Todavía no puedes usar cupones.");
    if (o.neg.state !== "none" && o.neg.state !== "rejected") throw err(409, "El cupón no se combina con un precio negociado.");
    const code = str(b.code, 20).toUpperCase();
    if (!code) throw err(400, "Escribe un cupón primero.");
    const { data: cp } = await sb.from("coupons").select("*").eq("code", code).maybeSingle();
    if (!cp) throw err(400, "Ese cupón no es válido.");
    if (couponExpired(cp)) throw err(400, "Ese cupón ya venció.");
    if (o.coupon) throw err(409, "Este pedido ya tiene un cupón aplicado.");
    if (couponFull(cp)) throw err(400, "Ese cupón ya alcanzó su límite de usos.");
    const { data: upd } = await sb.from("coupons").update({ uses: (cp.uses || 0) + 1 }).eq("code", code).eq("uses", cp.uses || 0).select("code");
    if (!upd || !upd.length) throw err(409, "Inténtalo de nuevo.");
    o.coupon = { code: cp.label, pct: cp.pct }; log(o, "Cupón aplicado: " + o.coupon.code); return done();
  }
  if (action === "edit") {
    if (o.status !== "approved") throw err(409, "Ya no puedes editar este pedido. Escribe a Soporte si necesitas un cambio.");
    const f = checkFields(b), ch: string[] = [];
    if (f.title !== o.title) ch.push("título");
    if (f.details !== o.details) ch.push("descripción");
    if (f.email !== o.email) ch.push("correo");
    if (!ch.length) return done();
    o.title = f.title; o.details = f.details; o.email = f.email;
    o.edited = { at: now(), fields: ch }; log(o, "El cliente editó su pedido: " + ch.join(", ")); return done();
  }
  if (action === "negotiate") {
    if (o.status !== "approved") throw err(409, "Todavía no puedes negociar el precio.");
    if (o.neg.state !== "none" && o.neg.state !== "rejected") throw err(409, "Ya hay una oferta en curso.");
    if (o.neg.tries >= CFG.maxNegotiationTries) throw err(409, "Ya usaste tus intentos.");
    const offer = int(b.offer);
    if (!(offer >= 1 && offer <= 1e6)) throw err(400, "Escribe un precio válido en pesos.");
    if (offer >= pricing(o).sub) throw err(400, "Ese monto es igual o mayor al precio actual, así que lo dejamos como está.");
    o.neg.state = "pending"; o.neg.offer = offer; o.neg.counter = null; log(o, "El cliente ofrece " + offer + " MXN"); return done();
  }
  if (action === "counter") {
    if (o.status !== "approved" || o.neg.state !== "counter") throw err(409, "No hay una contraoferta pendiente.");
    if (b.accept === true) { o.neg.price = o.neg.counter; o.neg.state = "accepted"; await releaseCoupon(o); o.coupon = null; log(o, "El cliente aceptó la contraoferta de " + o.neg.price + " MXN"); }
    else { o.neg.tries++; o.neg.state = "rejected"; o.neg.counter = null; log(o, "El cliente rechazó la contraoferta"); }
    return done();
  }
  if (action === "proof") {
    if (o.status !== "approved") throw err(409, "Todavía no puedes enviar el comprobante.");
    if (o.neg.state === "pending" || o.neg.state === "counter") throw err(409, "Primero se debe resolver la negociación del precio.");
    const m = typeof b.data === "string" ? b.data.match(/^data:image\/[a-z+.-]+;base64,([A-Za-z0-9+/=]+)$/) : null;
    if (!m) throw err(400, "Elige una imagen (JPG, PNG o similar).");
    if (m[1].length > 6.5e6) throw err(413, "La imagen es demasiado pesada (máximo 4 MB).");
    let bytes: Uint8Array;
    try { bytes = Uint8Array.from(atob(m[1]), (c) => c.charCodeAt(0)); } catch { throw err(400, "La imagen no es válida."); }
    if (bytes.length > 4.5 * 1024 * 1024) throw err(413, "La imagen es demasiado pesada (máximo 4 MB).");
    const kind = sniff(bytes);
    if (!kind) throw err(400, "Usa una imagen JPG, PNG, WebP o GIF.");
    const old = o.proof.path as string | null;
    const path = `${o.id}/${crypto.randomUUID()}.${kind.ext}`;
    const up = await sb.storage.from(BUCKET).upload(path, bytes, { contentType: kind.mime, upsert: false });
    if (up.error) throw err(500, "No se pudo guardar la imagen. Inténtalo de nuevo.");
    o.proof = { state: "review", path, at: now(), amount: pricing(o).total, name: str(b.name, 80) };
    o.status = "payment_review"; log(o, "Comprobante enviado por " + o.proof.amount + " MXN");
    try { const r = await done(); await removeFile(old); return r; } catch (e) { await removeFile(path); throw e; }
  }
  throw err(404, "No encontrado");
}

/* ---------- panel ---------- */
function assignPrice(o: O, raw: unknown) {
  const p = int(raw);
  if (!(p >= 1 && p <= 1e6)) throw err(400, "Escribe un precio válido en pesos.");
  if (o.neg.state === "pending" || o.neg.state === "counter") throw err(409, "Primero resuelve la negociación del cliente.");
  if (o.neg.state === "accepted") throw err(409, "Ya se acordó un precio negociado con el cliente.");
  if (p === o.evalPrice) return false;
  o.evalPrice = p; o.customPrice = true; log(o, "Precio asignado: " + p + " MXN"); return true;
}
async function requireAdmin(token: unknown) {
  if (typeof token !== "string" || token.length < 32) throw err(401, "Sesión no válida.");
  const { data } = await sb.from("admin_sessions").select("expires_at").eq("token_hash", await sha(token)).maybeSingle();
  if (!data || Date.parse(data.expires_at) < Date.now()) throw err(401, "Sesión no válida.");
}
const reviewView = (r: O) => ({ id: r.id, name: r.name, provider: r.provider, rating: r.rating, text: r.text, createdAt: r.created_at });

async function admin(method: string, path: string, b: O, token: unknown, ipHash: string) {
  const parts = String(path).split("/").filter(Boolean);
  b = b || {};
  if (parts[0] === "login" && method === "POST") {
    if (await tooMany("login_fail", ipHash, 5, 15)) throw err(429, "Demasiados intentos. Espera 15 minutos.");
    const pw = typeof b.password === "string" ? b.password.slice(0, 200) : "";
    const { data: ok } = await sb.rpc("admin_check_pw", { p: pw });
    if (ok !== true) { await addEvent("login_fail", ipHash); await new Promise((r) => setTimeout(r, 600)); throw err(401, "Contraseña incorrecta."); }
    const t = hex(rnd(32));
    await sb.from("admin_sessions").insert({ token_hash: await sha(t), expires_at: new Date(Date.now() + 24 * 3600e3).toISOString() });
    return { token: t };
  }
  await requireAdmin(token);
  if (parts[0] === "logout" && method === "POST") { await sb.from("admin_sessions").delete().eq("token_hash", await sha(String(token))); return { ok: true }; }

  if (parts[0] === "coupons") {
    if (method === "GET" && parts.length === 1) {
      const { data } = await sb.from("coupons").select("*").order("created_at", { ascending: false });
      return { coupons: (data || []).map(couponView) };
    }
    if (method === "POST" && parts.length === 1) {
      const raw = str(b.code, 20), pct = int(b.pct), permanent = b.permanent !== false;
      let maxUses: number | null = null;
      if (b.maxUses !== undefined && b.maxUses !== null && String(b.maxUses).trim() !== "") {
        maxUses = int(String(b.maxUses));
        if (!(maxUses >= 1 && maxUses <= 100000)) throw err(400, "El límite de personas debe ser un número de 1 en adelante (o déjalo vacío para no poner límite).");
      }
      if (!COUPON_RE.test(raw)) throw err(400, "El código debe tener de 3 a 20 letras, números, guion o guion bajo (sin espacios).");
      if (!(pct >= 1 && pct <= 100)) throw err(400, "El porcentaje de rebaja debe estar entre 1 y 100.");
      let expiresAt: string | null = null;
      if (!permanent) {
        const d = str(b.until, 10);
        if (!isoDay.test(d)) throw err(400, "Elige hasta qué día vale el cupón.");
        const [y, m, dd] = d.split("-").map(Number);
        // fin del día en hora de Monterrey (UTC-6, sin horario de verano)
        const end = new Date(Date.UTC(y, m - 1, dd, 29, 59, 59, 999));
        if (isNaN(end.getTime()) || m < 1 || m > 12 || dd < 1 || dd > 31) throw err(400, "Esa fecha no es válida.");
        if (end.getTime() < Date.now()) throw err(400, "La fecha de vigencia ya pasó.");
        expiresAt = end.toISOString();
      }
      const code = raw.toUpperCase();
      const { data, error } = await sb.from("coupons").insert({ code, label: raw[0].toUpperCase() + raw.slice(1), pct, permanent, expires_at: expiresAt, max_uses: maxUses }).select("*").single();
      if (error) { if (error.code === "23505") throw err(409, "Ya existe un cupón con ese código."); throw error; }
      return { coupon: couponView(data) };
    }
    if (method === "DELETE" && parts.length === 2) {
      const code = decodeURIComponent(parts[1]).toUpperCase();
      const { data } = await sb.from("coupons").delete().eq("code", code).select("code");
      if (!data || !data.length) throw err(404, "Cupón no encontrado.");
      return { ok: true };
    }
    throw err(405, "Método no permitido");
  }
  if (parts[0] === "reviews") {
    if (method === "GET" && parts.length === 1) {
      const { data } = await sb.from("reviews").select("id,name,provider,rating,text,created_at").order("created_at", { ascending: false });
      return { reviews: (data || []).map(reviewView) };
    }
    if (method === "DELETE" && parts.length === 2) {
      const { data } = await sb.from("reviews").delete().eq("id", decodeURIComponent(parts[1])).select("id");
      if (!data || !data.length) throw err(404, "Reseña no encontrada.");
      return { ok: true };
    }
    throw err(405, "Método no permitido");
  }
  if (parts[0] === "proof" && parts.length === 2 && method === "GET") {
    const o = await getOrder(parts[1]);
    if (!o || !o.proof.path) throw err(404, "Sin comprobante.");
    const { data, error } = await sb.storage.from(BUCKET).createSignedUrl(o.proof.path, 3600);
    if (error || !data) throw err(500, "No se pudo abrir el comprobante.");
    return { url: data.signedUrl };
  }
  if (parts[0] === "orders" && parts.length === 1 && method === "GET") {
    const { data } = await sb.from("orders").select("*").order("created_at", { ascending: false });
    return { orders: (data || []).map((r: O) => adminView(fromRow(r))) };
  }
  const o = parts[0] === "orders" && parts[1] ? await getOrder(parts[1]) : null;
  if (!o) throw err(404, "Pedido no encontrado.");
  const action = parts[2], done = async () => { await saveOrder(o); return { order: adminView(o) }; };
  if (method === "DELETE" && parts.length === 2) {
    if (!["rejected", "cancelled", "project_cancelled"].includes(o.status)) throw err(409, "Solo se pueden eliminar pedidos rechazados o cancelados.");
    await removeFile(o.proof.path);
    const { error } = await sb.from("orders").delete().eq("id", o.id);
    if (error) throw error;
    return { ok: true };
  }
  if (method !== "POST") throw err(405, "Método no permitido");
  if (action === "approve") {
    if (o.status !== "pending") throw err(409, "Este pedido ya fue revisado.");
    if (b.price !== undefined && b.price !== "") assignPrice(o, b.price);
    o.status = "approved"; log(o, "Pedido aprobado"); return done();
  }
  if (action === "price") {
    if (o.status !== "pending" && o.status !== "approved") throw err(409, "Ya no se puede cambiar el precio de este pedido.");
    assignPrice(o, b.price); return done();
  }
  if (action === "reject") {
    if (o.status !== "pending") throw err(409, "Este pedido ya fue revisado.");
    o.status = "rejected"; o.rejectReason = str(b.reason, 200); log(o, "Pedido rechazado" + (o.rejectReason ? ": " + o.rejectReason : "")); return done();
  }
  if (action === "neg") {
    if (o.status !== "approved" || o.neg.state !== "pending") throw err(409, "No hay una oferta pendiente.");
    if (b.action === "accept") { o.neg.price = o.neg.offer; o.neg.state = "accepted"; await releaseCoupon(o); o.coupon = null; log(o, "Oferta aceptada: " + o.neg.price + " MXN"); }
    else if (b.action === "reject") { o.neg.tries++; o.neg.state = "rejected"; log(o, "Oferta rechazada"); }
    else if (b.action === "counter") {
      const p = int(b.price), sub = pricing(o).sub;
      if (!(p >= 1 && p < sub)) throw err(400, "La contraoferta debe ser menor a " + sub + " MXN.");
      o.neg.counter = p; o.neg.state = "counter"; log(o, "Contraoferta enviada: " + p + " MXN");
    } else throw err(400, "Acción no válida.");
    return done();
  }
  if (action === "payment") {
    if (o.status !== "payment_review") throw err(409, "No hay un pago por revisar.");
    if (b.action === "approve") {
      const days = int(b.days);
      if (!(days >= 1 && days <= 90)) throw err(400, "Indica en cuántos días entregarás el proyecto (de 1 a 90).");
      o.etaDays = days; o.dueAt = new Date(Date.now() + days * 864e5).toISOString();
      o.proof.state = "approved"; o.status = "in_progress";
      const { data: n } = await sb.rpc("next_invoice_no");
      o.invoice = { no: "FAC-" + new Date().getFullYear() + "-" + String(n).padStart(4, "0"), issuedAt: now(), warranty: CFG.warrantyDays };
      log(o, "Pago aprobado · " + o.invoice.no + " · entrega en " + days + (days === 1 ? " día" : " días"));
    } else if (b.action === "reject" || b.action === "resend") {
      // reject: el pago nunca llegó. resend: no se pudo verificar; el cliente vuelve a subir el comprobante.
      // En ambos casos se borra la imagen guardada.
      const resend = b.action === "resend", note = str(b.note, 200), old = o.proof.path;
      o.proof = { state: resend ? "resend" : "rejected", path: null, note };
      o.status = "approved";
      log(o, resend ? "Se pidió reenviar el comprobante" + (note ? ": " + note : "") : "Pago rechazado: no llegó" + (note ? " · " + note : ""));
      const r = await done(); await removeFile(old); return r;
    } else throw err(400, "Acción no válida.");
    return done();
  }
  if (action === "deliver") {
    if (o.status !== "in_progress" && o.status !== "delivered") throw err(409, "El pago aún no está aprobado.");
    const link = str(b.link, 500); let ok = false;
    try { const u = new URL(link); ok = u.protocol === "https:" || u.protocol === "http:"; } catch { /* inválida */ }
    if (!ok) throw err(400, "Escribe una URL de descarga válida (http o https).");
    o.delivery = { link, at: o.delivery ? o.delivery.at : now() }; o.status = "delivered"; o.delay = null; log(o, "Proyecto terminado · " + link); return done();
  }
  if (action === "postpone") {
    if (o.status !== "in_progress") throw err(409, "Solo puedes posponer un proyecto en curso.");
    const shift = (d: number) => { o.dueAt = new Date((o.dueAt ? Date.parse(o.dueAt) : Date.now()) + d * 864e5).toISOString(); o.etaDays = Math.max(1, (o.etaDays || 0) + d); };
    if (o.delay && o.delay.days) shift(-o.delay.days); // se quita el retraso anterior antes de aplicar otro
    if (b.off === true) { o.delay = null; log(o, "Se quitó el aviso de retraso"); }
    else {
      const add = int(b.days), note = str(b.note, 200);
      if (!(add >= 1 && add <= 90)) throw err(400, "Indica cuántos días más tardarás (de 1 a 90).");
      shift(add); o.delay = { at: now(), note, days: add };
      log(o, "Proyecto pospuesto: +" + add + (add === 1 ? " día" : " días") + (note ? " · " + note : ""));
    }
    return done();
  }
  if (action === "cancel_project") {
    if (o.status !== "in_progress") throw err(409, "Solo puedes cancelar un proyecto en curso.");
    const amount = pricing(o).total, reason = str(b.reason, 200);
    o.status = "project_cancelled"; o.delay = null; o.cancel = { at: now(), reason, amount };
    log(o, "Comisión cancelada · se devuelven " + amount + " MXN" + (reason ? " · " + reason : "")); return done();
  }
  throw err(404, "No encontrado");
}

/* ---------- entrada ---------- */
const reply = (obj: unknown, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return reply({ error: "No encontrado" }, 404);
  try {
    const text = await req.text();
    if (text.length > 7e6) throw err(413, "La solicitud es demasiado grande.");
    let j: O; try { j = JSON.parse(text); } catch { throw err(400, "Solicitud no válida."); }
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "?";
    const ipHash = (await sha("dz|" + ip)).slice(0, 32);
    cleanup().catch(() => {});
    const m = String(j.m || "GET").toUpperCase(), p = String(j.p || "");
    if (j.s === "o") return reply(await orders(m, p, j.b, ipHash));
    if (j.s === "a") return reply(await admin(m, p, j.b, j.t, ipHash));
    throw err(404, "No encontrado");
  } catch (e) {
    if (e instanceof HttpErr) return reply({ error: e.message }, e.status);
    console.error(e);
    return reply({ error: "Error del servidor. Inténtalo de nuevo." }, 500);
  }
});

