// The site is static files. The only code: `curl -fsSL https://armcade.dev | sh` gets the install script at "/",
// since curl and wget ask for a page without saying so in any header but their User-Agent.
const shell = /^(curl|wget)\//i;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const toShell = url.pathname === "/" && shell.test(request.headers.get("User-Agent") ?? "");
    const response = await env.ASSETS.fetch(toShell ? new URL("/install", url) : request);
    const out = new Response(response.body, response);
    out.headers.append("Vary", "User-Agent");
    return out;
  },
};
