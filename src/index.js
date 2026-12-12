export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Handle recipe generation requests securely on the server
    if (url.pathname === "/api/recipes" && request.method === "POST") {
      if (!env.GEMINI_API_KEY) {
        return new Response(
          JSON.stringify({ error: { message: "Server missing GEMINI_API_KEY secret." } }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }

      try {
        const body = await request.json();

        const geminiResponse = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
          }
        );

        const data = await geminiResponse.text();
        return new Response(data, {
          status: geminiResponse.status,
          headers: { "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(
          JSON.stringify({ error: { message: "Worker proxy error: " + err.message } }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }
    }

    // Serve static files (public/index.html) for all other routes
    return env.ASSETS.fetch(request);
  }
};