![UncensoredLabs — uncensored models, one API](assets/banner.svg)

# Uncensored AI API — UncensoredLabs

Access uncensored, abliterated, and standard **DeepSeek, Qwen, GLM, Kimi, and MiniMax models** through OpenAI Chat Completions (`/v1/chat/completions`), stateless OpenAI Responses (`/v1/responses`), and Anthropic Messages (`/v1/messages`), or use them directly in browser Chat. Keep your client, change the base URL, and choose a model.

[Get started](https://uncensoredlabs.dev/signup?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Models](https://uncensoredlabs.dev/models?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Pricing](https://uncensoredlabs.dev/pricing?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Live Analytics](https://uncensoredlabs.dev/analytics?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Browser Chat](https://uncensoredlabs.dev/dashboard/chat?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Documentation](https://uncensoredlabs.dev/docs?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api)

Built in Switzerland. This is the official public repository for **guides, configuration examples and API samples**. The hosted platform's implementation is not included.

## Start with a working request

Create an account and an **application API key** in the dashboard. A 16-digit account sign-in key is a different credential; do not use it in API requests.

```bash
export UNCENSOREDLABS_API_KEY="YOUR_APPLICATION_API_KEY"
curl --fail-with-body https://uncensoredlabs.dev/v1/chat/completions \
  -H "Authorization: Bearer $UNCENSOREDLABS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-v4.1-flash-1017-abliterated",
    "messages": [{"role": "user", "content": "Review this security design: customer comments are rendered as HTML in an admin console. Explain the attack path and how to verify the fix."}],
    "max_tokens": 1024
  }'
```

Eligible new accounts receive **$0.10 in non-expiring trial credits** (repeat-trial signals can require verification). Pay-as-you-go top-ups start at **$3** (credits do not expire), with optional 30-day usage-discount packages (**Developer** $20 / 2.5% off, **Growth** $50 / 5% off, **Scale** $200 / 10% off + priority). Check your available balance via the dashboard or `GET /v1/credits` / `GET /v1/key`: requests reserve credit before generation, and a small balance may not cover every model's reservation.

## Models

Snapshot checked **December 6, 2026** against the [public API catalog](https://uncensoredlabs.dev/v1/models). USD per **one million tokens**, before any active plan discount. Context is **1,048,576 tokens** for every model below; input and output must fit the provider's context accounting.

| Exact API model ID | Classification | Input | Cached input | Output | Maximum output | Capabilities |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| `deepseek-v4.1-flash-fast` | Standard | $0.01 | $0.002 | $0.08 | 262,144 | Text, streaming, tools, images |
| `minimax-m3.1-flash` | Standard | $0.02 | $0.002 | $0.08 | 512,000 | Text, streaming, tools, images |
| `qwen4-35b-a3b-abliterated` | Abliterated | $0.03 | $0.003 | $0.12 | 131,072 | Text, streaming, tools, images |
| `deepseek-v4.1-flash-1017-abliterated` | Abliterated | $0.12 | $0.019 | $0.45 | 131,072 | Text, streaming, tools, images |
| `deepseek-v4.1-flash-abliterated-fast` | Abliterated | $0.12 | $0.025 | $0.45 | 65,536 | Text, streaming, tools, images |
| `glm-5.3-flash-abliterated` | Abliterated | $0.12 | $0.025 | $0.50 | 131,072 | Text, streaming, tools, images |
| `kimi-k3.1-pro` | Standard | $0.25 | $0.15 | $2.50 | 131,072 | Text, streaming, tools, images |
| `glm-5.3-abliterated` | Abliterated | $1.00 | $0.15 | $2.00 | 131,072 | Text, streaming, tools |
| `kimi-k3.1-pro-abliterated` | Abliterated | $1.50 | $0.15 | $3.00 | 131,072 | Text, streaming, tools, images |

All nine catalog entries support text, streaming, function tools, and controllable `reasoning_effort`; eight also accept image/vision inputs (Kimi K3.1 Pro models support up to 10 images per request). **Catalog inclusion does not mean a model is currently healthy.** See [model details and performance](docs/models.md), [live analytics](https://uncensoredlabs.dev/analytics?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api), and the [pricing page](https://uncensoredlabs.dev/pricing?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) for live links and measurement limitations. Rates and availability can change; the live catalog takes precedence.

## Supported endpoints

- `POST /v1/chat/completions` — OpenAI Chat Completions (JSON or SSE streaming)
- `POST /v1/responses` — Stateless OpenAI Responses API (compatible with OpenAI Codex CLI)
- `POST /v1/messages` — Anthropic Messages API (`x-api-key` or `Authorization: Bearer`, compatible with Claude Code)
- `GET /v1/models` and `GET /v1/models/{id}` — Live model catalog, pricing, capabilities, and reasoning controls
- `GET /v1/credits` and `GET /v1/key` — Wallet balance and per-key spend/limit inspection

## What to build

- **Security research:** reason through vulnerability chains, review application trust boundaries, and turn findings into regression tests.
- **Reverse engineering:** explain decompiled routines, recover file-format structures, and compare a vulnerable function with its patch.
- **Developer tools & coding agents:** connect Claude Code, OpenAI Codex CLI, Cline, Continue, OpenCode, or custom agent loops with streaming, vision, and tool calling.
- **Creative work & chat frontends:** connect SillyTavern, Open WebUI, LibreChat, TypingMind, or JanitorAI for models designed for fewer refusals.
- **Trust and safety:** create labeled evaluation cases and analyze moderation failure modes.

“Abliterated” describes models whose weights have been modified to reduce refusal behavior. It does not promise a correct answer or no refusals on every prompt. UncensoredLabs is an independent service, not affiliated with OpenAI, Anthropic, DeepSeek, Qwen, Zhipu AI, Moonshot, or MiniMax.

## Guides and examples

| Guide | What you get |
| --- | --- |
| [Quickstart](docs/quickstart.md) | Linux/macOS and PowerShell setup; Chat Completions, Responses, Messages, and `/v1/credits` |
| [Python](examples/chat.py) | OpenAI SDK request with automatic retries disabled and diagnostic ID logging |
| [TypeScript](examples/chat.ts) | OpenAI SDK request with typed error handling and diagnostic ID logging |
| [Streaming](docs/streaming.md) | Incremental text, reasoning deltas, usage events, and stream failures |
| [Streaming Python](examples/stream.py) | Runnable streamed response |
| [Streaming TypeScript](examples/stream.ts) | Runnable streamed response |
| [Coding & chat clients](docs/clients.md) | Claude Code, Codex CLI, Cline, Continue, OpenCode, SillyTavern, Open WebUI, LibreChat |
| [Model catalog](docs/models.md) | Limits, pricing, reasoning efforts, vision limits, live performance, and model page links |
| [Security research workflows](docs/security-research.md) | Concrete prompts for analysis and evaluation |
| [Errors and billing](docs/errors-and-billing.md) | HTTP errors, rate limits, reservations, 2-minute hold release, and retry decisions |
| [Compatibility and privacy](docs/compatibility.md) | Supported protocols, vision/body limits, and zero-storage content handling |

## Stay in touch

[X / @uncensoredlabs0](https://x.com/uncensoredlabs0) · [Telegram bot](https://t.me/UncensoredLabsDevBot) · [Changelog](https://uncensoredlabs.dev/changelog?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Website](https://uncensoredlabs.dev/?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api)

Use [issues](https://github.com/UncensoredLabs/uncensored-ai-api/issues) for reproducible documentation problems and example improvements. Keep account, payment and vulnerability details out of public issues; see [support and security reporting](SECURITY.md).

## License

The original documentation and example code in this repository are [MIT licensed](LICENSE). That license does not cover hosted platform source, model weights, provider services or third-party trademarks.
