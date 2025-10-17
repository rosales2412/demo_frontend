const $ = (id) => document.getElementById(id);
const out = $("output");
const pretty = (x) => out.textContent = JSON.stringify(x, null, 2);

async function jget(path){
  const r = await fetch(`${window.API_BASE_URL}${path}`);
  return await r.json();
}
async function jpost(path, body){
  const r = await fetch(`${window.API_BASE_URL}${path}`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(body),
  });
  return await r.json();
}

$("btnHealth").onclick = async () => {
  try { pretty(await jget("/api/health")); }
  catch(e){ pretty({ error: String(e) }); }
};
$("btnHello").onclick = async () => {
  try { pretty(await jget("/api/hello")); }
  catch(e){ pretty({ error: String(e) }); }
};
$("btnEcho").onclick = async () => {
  try {
    const body = JSON.parse($("echoInput").value || "{}");
    pretty(await jpost("/api/echo", body));
  } catch(e) {
    pretty({ error: "JSON inválido o error de red", detalle: String(e) });
  }
};
$("btnReset").onclick = () => {
  $("echoInput").value = '{ "nombre": "César", "ok": true }';
  pretty({});
};
