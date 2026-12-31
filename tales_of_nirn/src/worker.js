export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/player" && request.method === "GET") {
      const normalized_name = url.searchParams.get("id");
    }

    if (url.pathname === "/api/races" && request.method === "GET") {
      const { results } = json(await env.DB.prepare("SELECT * FROM race").all())
      return Response(JSON.stringify(results))
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found", path: url.pathname }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};