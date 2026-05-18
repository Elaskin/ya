Bun.serve({
  async fetch(req) {
    const url = new URL(req.url);
    console.log(url.pathname);
    const path = url.pathname === "/" ? "/index.html" : `${url.pathname}`;
    const file = Bun.file(`.${path}`);

    // Check if the file exists before returning
    if (await file.exists()) {
      return new Response(file);
    }

    return new Response("Not Found", { status: 404 });
  },
  port: 3000,
});
