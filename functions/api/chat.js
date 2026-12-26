
export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) {
      return Response.json(
        { error: "Cloudflare AI binding is missing." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = body.message;

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const result = await env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct",
      {
        messages: [
          {
            role: "system",
            content: "You are CLOUD AI, a helpful AI assistant. Reply clearly and help with coding, learning, and creative tasks."
          },
          {
            role: "user",
            content: message.slice(0, 12000)
          }
        ]
      }
    );

    return Response.json({
      reply: result.response || "No response received."
    });

  } catch (error) {
    return Response.json(
      { error: "AI request failed. Check your Cloudflare setup." },
      { status: 500 }
    );
  }
}
