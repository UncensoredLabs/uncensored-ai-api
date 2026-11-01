# Quickstart

1. [Create an account](https://uncensoredlabs.dev/signup?utm_source=github&utm_medium=guide&utm_campaign=uncensored-ai-api).
2. Create an application API key in **Dashboard → API keys**. Keep it secret. Your account sign-in key is not an application API key.
3. Check the available balance. Eligible trials receive $0.10, with verification required when repeat signals trigger. Paid top-ups start at $3.
4. Set the environment variable and run an example below.

## Configure the environment

macOS / Linux:

```bash
export UNCENSOREDLABS_API_KEY="YOUR_APPLICATION_API_KEY"
```

PowerShell:

```powershell
$env:UNCENSOREDLABS_API_KEY = 'YOUR_APPLICATION_API_KEY'
```

Use `https://uncensoredlabs.dev/v1` as the SDK base URL. It already includes `/v1`; do not append a second `/v1`. See [the current catalog](https://uncensoredlabs.dev/v1/models) for exact IDs.

## Python

Requires Python 3.10+ and the official `openai` package:

```bash
python -m pip install openai
python examples/chat.py
python examples/stream.py
```

The samples read `UNCENSOREDLABS_API_KEY`; optionally set `UNCENSOREDLABS_MODEL` to another catalog ID. Start with a small output budget before requesting the full model maximum.

## TypeScript

Requires Node.js 22+ and a package manager:

```bash
npm install openai
npm install --save-dev tsx typescript @types/node
npx tsx examples/chat.ts
npx tsx examples/stream.ts
```

Never embed an API key in a browser bundle. A browser app should call your own server, which holds the credential. Direct API requests with an application key must not use dashboard session cookies.

## cURL (macOS / Linux)

```bash
curl --fail-with-body https://uncensoredlabs.dev/v1/chat/completions \
  -H "Authorization: Bearer $UNCENSOREDLABS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"deepseek-v4.1-flash-1017-abliterated","messages":[{"role":"user","content":"Explain the difference between authentication and authorization, with one bug example."}],"max_tokens":512}'
```

## PowerShell request

```powershell
$body = @{
  model = 'deepseek-v4.1-flash-1017-abliterated'
  messages = @(@{ role = 'user'; content = 'Explain authentication versus authorization.' })
  max_tokens = 512
} | ConvertTo-Json -Depth 8
Invoke-RestMethod -Method Post -Uri 'https://uncensoredlabs.dev/v1/chat/completions' `
  -Headers @{ Authorization = "Bearer $env:UNCENSOREDLABS_API_KEY" } `
  -ContentType 'application/json' -Body $body
```

If a request fails, read [errors and billing](errors-and-billing.md) before retrying. The examples disable SDK retries so a provider failure does not silently generate another billable request.
