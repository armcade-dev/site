// The site is static files. The code: `curl -fsS https://armcade.dev | sh` gets the install script at "/" (and
// /media/ gets byte ranges, below), since curl and wget ask for a page without saying so in any header but their User-Agent.
const shell = /^(curl|wget)\//i;

// Over plain http anyone on the network can change what is sent, so the installer goes out over https only.
const useHttps = `#!/bin/sh
echo "armcade install: run it over https: curl -fsS https://armcade.dev | sh" >&2
exit 1
`;

// Static assets ignore Range and always send the whole file, but browsers need byte ranges to seek in a video and
// Safari to play it at all. So the Worker serves /media/: one range of the file as 206, or the file as before.
async function media(request, env) {
  const range = request.headers.get("Range");
  const response = await env.ASSETS.fetch(range ? new Request(request.url, { headers: { Accept: "*/*" } }) : request);
  if (!response.ok) return response;
  if (!range) {
    const out = new Response(response.body, response);
    out.headers.set("Accept-Ranges", "bytes");
    return out;
  }
  const body = await response.arrayBuffer();
  const size = body.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  let start = m && m[1] !== "" ? Number(m[1]) : NaN;
  let end = m && m[2] !== "" ? Number(m[2]) : size - 1;
  if (m && m[1] === "" && m[2] !== "") { start = Math.max(0, size - Number(m[2])); end = size - 1; } // bytes=-n
  if (!(start >= 0) || start >= size || end < start) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  end = Math.min(end, size - 1);
  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(new Uint8Array(body, start, end - start + 1), { status: 206, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const toShell = url.pathname === "/" && shell.test(request.headers.get("User-Agent") ?? "");
    if (url.protocol === "http:" && !env.LOCAL) { // npm run dev sets LOCAL: it serves http
      if (toShell) {
        return new Response(useHttps, { headers: { "Content-Type": "text/plain; charset=utf-8", Vary: "User-Agent" } });
      }
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname.startsWith("/media/")) return media(request, env);
    const response = await env.ASSETS.fetch(toShell ? new URL("/install", url) : request);
    const out = new Response(response.body, response);
    out.headers.append("Vary", "User-Agent");
    return out;
  },
};
