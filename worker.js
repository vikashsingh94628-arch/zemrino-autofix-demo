// Zemrino demo app: a small Cloudflare Worker that serves one page.
const SECURITY_HEADERS = {
  "content-security-policy": "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "strict-transport-security": "max-age=31536000; includeSubDomains"
};

export default {
  async fetch(request) {
    const html = `<!doctype html><html><head><title>Demo app</title></head>
<body><h1>Hello from the demo app</h1></body></html>`;
    return new Response(html, {
      headers: { ...SECURITY_HEADERS, "content-type": "text/html; charset=utf-8" }
    });
  }
};
