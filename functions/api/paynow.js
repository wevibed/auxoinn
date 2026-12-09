// Cloudflare Pages Function -> POST /api/paynow
// Set env vars in Pages settings: PAYNOW_ID, PAYNOW_KEY
async function sha512(s){
  const b = await crypto.subtle.digest("SHA-512", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2,"0")).join("").toUpperCase();
}
export async function onRequestPost({ request, env }) {
  const o = new URL(request.url).origin;
  const b = await request.json();
  const f = {
    id: env.PAYNOW_ID,
    reference: "AUXO-" + Date.now(),
    amount: b.amount,
    additionalinfo: (b.items || "").replace(/\n/g, ", ").slice(0, 120),
    returnurl: o + "/?paid=1",
    resulturl: o + "/api/paynow-result",
    authemail: b.email,
    status: "Message"
  };
  const hash = await sha512(Object.values(f).join("") + env.PAYNOW_KEY);
  const body = new URLSearchParams({ ...f, hash });
  const r = await fetch("https://www.paynow.co.zw/interface/initiatetransaction", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
  const p = new URLSearchParams(await r.text());
  const json = p.get("status")?.toLowerCase() === "ok"
    ? { url: p.get("browserurl") }
    : { error: p.get("error") || "Paynow declined the request." };
  return new Response(JSON.stringify(json), { headers: { "Content-Type": "application/json" } });
}
