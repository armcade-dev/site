// The site is static files. The only code: `curl -fsS https://armcade.dev | sh` gets the install script at "/",
// since curl and wget ask for a page without saying so in any header but their User-Agent.
const shell = /^(curl|wget)\//i;

// Over plain http anyone on the network can change what is sent, so the installer goes out over https only.
const useHttps = `#!/bin/sh
echo "armcade install: run it over https: curl -fsS https://armcade.dev | sh" >&2
exit 1
`;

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
    const response = await env.ASSETS.fetch(toShell ? new URL("/install", url) : request);
    const out = new Response(response.body, response);
    out.headers.append("Vary", "User-Agent");
    return out;
  },
};
