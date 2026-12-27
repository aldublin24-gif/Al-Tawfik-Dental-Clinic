const BASE = "https://raw.githubusercontent.com/aldublin24-gif/Al-Tawfik-Dental-Clinic/main/";

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }

    const url = new URL(request.url);
    const path = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const types = {
      "index.html": "text/html; charset=utf-8",
      "styles.css": "text/css; charset=utf-8",
      "script.js": "text/javascript; charset=utf-8",
      "logo-horizontal.svg": "image/svg+xml; charset=utf-8",
      "logo-social.svg": "image/svg+xml; charset=utf-8",
      "logo-horizontal.webp": "image/webp",
      "logo-social-white.webp": "image/webp"
    };

    if (!Object.prototype.hasOwnProperty.call(types, path)) {
      return new Response("Not found", { status: 404 });
    }

    const upstream = await fetch(BASE + path, {
      cf: { cacheEverything: true, cacheTtl: 60 }
    });

    if (!upstream.ok) {
      return new Response("Site file unavailable", { status: 502 });
    }

    const headers = new Headers(upstream.headers);
    headers.set("Content-Type", types[path]);
    headers.set("Cache-Control", "public, max-age=60");
    headers.set("X-Content-Type-Options", "nosniff");
    return new Response(request.method === "HEAD" ? null : upstream.body, {
      status: 200,
      headers
    });
  }
};
