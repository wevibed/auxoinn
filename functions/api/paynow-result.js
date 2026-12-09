// Paynow posts the final payment status here (resulturl). Replace the body
// with your own logic (e.g. mark the order paid, notify WhatsApp) when ready.
export async function onRequestPost({ request }) {
  const body = await request.text();
  console.log("Paynow result:", body);
  return new Response("OK");
}
