export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const hostname = url.hostname.toLowerCase();

    // Root of the panel subdomain serves /panel/index.html.
    if (hostname === "panel.rozzamc.pl" && url.pathname === "/") {
      url.pathname = "/panel/index.html";
    }

    // Root of the main domain explicitly serves /index.html.
    if (hostname === "rozzamc.pl" && url.pathname === "/") {
      url.pathname = "/index.html";
    }

    return env.ASSETS.fetch(new Request(url, request));
  }
};
