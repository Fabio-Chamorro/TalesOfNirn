export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    if (url.pathname === "/api/character" && request.method === "GET") {
      const normalized_name = url.searchParams.get("name");
      const result = await env.DB.prepare("SELECT * FROM characters where normalized_name = ?").bind(normalized_name).first();
      return Response.json({response:"ok", data:result}, {status: 201});
    }

    if (url.pathname === "/api/races" && request.method === "GET") {
      const { results } = await env.DB.prepare("SELECT * FROM race").all();
      return Response.json(results);
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found", path: url.pathname }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};