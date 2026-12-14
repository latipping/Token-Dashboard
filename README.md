# Token-Dashboard

Tokenboard tracks OpenAI and Gemini API tokens. Consumer chat subscriptions are separate.

## Mobile dashboard

Serve this directory as a static site or keep index.html and app.js together and open index.html in a browser. Choose Data sources to enter counts manually, import Gemini response JSON with usageMetadata, or download the CSV template. Each import replaces data for the providers included in the file. Usage stays in browser storage. Export CSV before changing devices or clearing site data.

## Other versions

- Tokenboard.html is a standalone import-only dashboard.
- Tokenboard.zip includes the local OpenAI sync server and its source. Extract it, install Node.js 22 or newer, run `node server.mjs` in the extracted directory and open http://127.0.0.1:3000. Use an OpenAI organization admin key only in the local app. Never commit keys or personal usage exports.
