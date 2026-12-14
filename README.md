# Token-Dashboard

Tokenboard refreshes the dashboard every five seconds while the tab is visible. The Node server keeps collecting usage while the tab is closed. It does not send notifications. Counts cover API calls, not ChatGPT or Gemini subscriptions.

## Use from an iPhone

Use a private server with HTTPS and persistent storage. GitHub Pages and the old static preview can't run this server.

[Set up on Render](https://dashboard.render.com/select-repo?type=blueprint) by choosing this repository as a Blueprint. The included render.yaml uses a **paid** Starter service and persistent disk. Review pricing before deploying. Set DASHBOARD_PASSWORD to a unique random password of at least 16 characters. Open the resulting HTTPS URL, sign in as **owner** with that password, and tap **API keys**. Bookmark the page in Safari.

## Free local setup on a computer

With Node.js 22 or newer, run `npm start` in the repository folder and open http://127.0.0.1:3000. No dependencies required. Keep the server running. Without DASHBOARD_PASSWORD the server binds to loopback only. Only use this mode on a trusted single-user computer. For remote use, set the password and require HTTPS through your hosting provider or reverse proxy.

## Connect once

- **OpenAI organization** — Choose Admin key and enter an [organization admin key](https://platform.openai.com/settings/organization/admin-keys). Requires organization owner access. Fetches up to 180 days from the organization completions usage endpoint. Rechecks recent days every five minutes and catches up after downtime. Provider reporting may lag. Counts include all projects in the organization.
- **OpenAI project key** — Alternative to admin sync. Counts new Chat Completions and Responses calls sent through the dashboard. Switching modes clears previous OpenAI totals.
- **Gemini API** — Enter a Gemini API key, then configure your calling app as below. A standard key has no account-wide token history endpoint. Requests made directly to Google, including from other apps, are invisible here.

### Project keys need one client change

Use the base URL shown under API keys and the dashboard routing token instead of your provider key. Example Python configuration where DASHBOARD_URL is your HTTPS origin without a trailing slash and ROUTING_TOKEN is the secret displayed by Tokenboard.

```python
import os
from google import genai
from openai import OpenAI

url = os.environ["DASHBOARD_URL"]
token = os.environ["ROUTING_TOKEN"]
gemini = genai.Client(api_key=token, http_options={"base_url": url + "/gemini"})
openai = OpenAI(api_key=token, base_url=url + "/openai/v1")
```

Gemini supports generateContent and streamGenerateContent for v1 and v1beta. OpenAI supports /v1/chat/completions and /v1/responses. JSON requests up to 32 MB are forwarded. Only successful responses with usage metadata count. Streaming calls need to finish. Gemini counts total minus prompt as output, including thinking tokens. Project keys are checked by the provider on the first routed request.

## Security and storage

Use a trusted host. The server processes routed requests including prompts. It stores daily aggregates, provider keys and a routing token **in plaintext** in a restricted usage.json file in DATA_DIR (defaults to ~/.tokenboard). Protect that directory and backups. Never commit it. The routing token can spend credits on both configured project keys. Keep it as private as an API key. If exposed, revoke affected provider keys and rotate the routing token by stopping the server and removing the token field from usage.json before restarting. Changing or disconnecting a key clears that provider's saved totals. Export CSV before changing keys.

Run `npm test` for mocked provider and restart checks. The legacy standalone HTML and ZIP downloads predate automatic updates. Use the repository source for this version.
