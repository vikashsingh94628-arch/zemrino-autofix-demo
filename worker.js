// Zemrino demo app: a small Cloudflare Worker that serves one page.
export default {
  async fetch(request) {
    const html = `<!doctype html><html><head><title>Demo app</title></head>
<body><h1>Hello from the demo app</h1></body></html>`;
    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
};
