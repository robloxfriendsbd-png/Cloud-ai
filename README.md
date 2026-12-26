# CLOUD AI

A responsive AI workspace starter project for mobile and desktop.

## Included
- AI chat UI connected to a Cloudflare Pages Function endpoint
- AI task planning, website planning and coding prompts
- Browser text-to-speech
- Browser-local project name list
- Image/video/publishing sections clearly marked as requiring integrations

## Deploy notes
1. Push this repository to GitHub.
2. Create a Cloudflare Pages project connected to the repository.
3. Ensure Pages Functions are enabled (the `functions/api/chat.js` file provides `/api/chat`).
4. Configure a Cloudflare Workers AI binding named `AI` for the Pages project.
5. Deploy and test `/api/chat`.

The AI binding and selected model must be available for your Cloudflare account and deployment. This starter does not include image/video generation, autonomous file editing, website deployment, or APK building. Those need separate providers and secure integrations.

Never put secret API keys or deployment tokens in `index.html`, `style.css`, or `app.js`.
