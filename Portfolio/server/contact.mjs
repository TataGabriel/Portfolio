// The UI posts to /api/contact. Wire this handler to your preferred provider (Resend, Postmark, Formspree, etc.).
// Keep provider credentials in the managed project secret store, never in source control.
export async function handleContact(request, env) {
  const body = await request.json();
  if (!body?.name || !body?.email || !body?.message) return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
  if (!env.CONTACT_ENDPOINT) return Response.json({ ok: true, mode: 'demo', message: 'Configure CONTACT_ENDPOINT for live delivery.' });
  const response = await fetch(env.CONTACT_ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  return new Response(JSON.stringify({ ok: response.ok }), { status: response.ok ? 200 : 502 });
}
