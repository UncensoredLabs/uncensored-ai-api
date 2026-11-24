![UncensoredLabs — uncensored models, one API](assets/banner.svg)

# Uncensored AI API — UncensoredLabs

Access uncensored, abliterated, and standard **DeepSeek, GLM, Kimi, and MiniMax models** through one OpenAI-compatible API, or use them directly in browser Chat. Keep your client, change the base URL, and choose a model.

[Get started](https://uncensoredlabs.dev/signup?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Models](https://uncensoredlabs.dev/models?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Pricing](https://uncensoredlabs.dev/pricing?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Browser Chat](https://uncensoredlabs.dev/dashboard/chat?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) · [Documentation](https://uncensoredlabs.dev/docs?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api)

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

Eligible new accounts receive **$0.10 in trial credits**; repeat-trial signals can require identity verification. Prepaid top-ups start at **$3**. Check the dashboard's available balance: requests reserve credit before generation, and a small balance may not cover every model's reservation.

## Models

Snapshot checked **November 24, 2026** against the [public API catalog](https://uncensoredlabs.dev/v1/models). USD per **one million tokens**, before any active plan discount. Context is **1,048,576 tokens** for every model below; input and output must fit the provider's context accounting.

| Exact API model ID | Classification | Input | Cached input | Output | Maximum output | Capabilities |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| `deepseek-v4.1-flash-fast` | Standard | $0.01 | $0.002 | $0.08 | 262,144 | Text, streaming, tools, images |
| `minimax-m3.1-flash` | Standard | $0.02 | $0.002 | $0.08 | 512,000 | Text, streaming, tools, images |
| `deepseek-v4.1-flash-1017-abliterated` | Abliterated | $0.12 | $0.019 | $0.45 | 131,072 | Text, streaming, tools, images |
| `deepseek-v4.1-flash-abliterated-fast` | Abliterated | $0.12 | $0.025 | $0.45 | 65,536 | Text, streaming, tools |
| `glm-5.3-flash-abliterated` | Abliterated | $0.12 | $0.025 | $0.50 | 131,072 | Text, streaming, tools, images |
| `kimi-k3.1-pro` | Standard | $0.25 | $0.15 | $2.50 | 131,072 | Text, streaming, tools, images |
| `glm-5.3-uncensored` | Uncensored (legacy) | $0.35 | $0.10 | $0.35 | 131,072 | Text, streaming, tools |
| `deepseek-v4-pro-uncensored` | Uncensored (legacy) | $0.50 | $0.10 | $0.50 | 65,536 | Text, streaming, tools |
| `glm-5.3-abliterated` | Abliterated | $1.00 | $0.15 | $2.00 | 131,072 | Text, streaming, tools |
| `kimi-k3.1-pro-abliterated` | Abliterated | $2.50 | $0.25 | $5.00 | 131,072 | Text, streaming, tools, images |

All ten catalog entries support text, streaming and function tools; six also accept image inputs. **Catalog inclusion does not mean a model is currently healthy.** See [model details and performance](docs/models.md) and the [pricing page](https://uncensoredlabs.dev/pricing?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api) for live links and measurement limitations. Rates and availability can change; the live catalog takes precedence.

## What to build

- **Security research:** reason through vulnerability chains, review application trust boundaries, and turn findings into regression tests.
- **Reverse engineering:** explain decompiled routines, recover file-format structures, and compare a vulnerable function with its patch.
- **Developer tools:** connect a coding assistant, process tool calls, or integrate streamed text into your own interface.
- **Creative work:** explore difficult themes and unconventional characters with models designed for fewer refusals.
- **Trust and safety:** create labeled evaluation cases and analyze moderation failure modes.

“Abliterated” describes models whose weights have been modified to reduce refusal behavior. It does not promise a correct answer or no refusals on every prompt. UncensoredLabs is an independent service, not affiliated with OpenAI, DeepSeek, Zhipu AI, Moonshot or MiniMax.

## Guides and examples

| Guide | What you get |
| --- | --- |
| [Quickstart](docs/quickstart.md) | Linux/macOS and PowerShell environment setup; first request |
| [Python](examples/chat.py) | OpenAI SDK request with automatic retries disabled |
| [TypeScript](examples/chat.ts) | OpenAI SDK request with typed error handling |
| [Streaming](docs/streaming.md) | Incremental text, usage events and stream failures |
| [Streaming Python](examples/stream.py) | Runnable streamed response |
| [Streaming TypeScript](examples/stream.ts) | Runnable streamed response |
| [Coding clients](docs/clients.md) | Cline, Continue and OpenCode configuration |
| [Model catalog](docs/models.md) | Limits, pricing, live performance and model page links |
| [Security research workflows](docs/security-research.md) | Concrete prompts for analysis and evaluation |
| [Errors and billing](docs/errors-and-billing.md) | HTTP errors, rate limits, reservations and retry decisions |
| [Compatibility and privacy](docs/compatibility.md) | Supported protocol and content handling |

## Stay in touch

[X / @uncensoredlabs0](https://x.com/uncensoredlabs0) · [Telegram bot](https://t.me/UncensoredLabsDevBot) · [Website](https://uncensoredlabs.dev/?utm_source=github&utm_medium=repository&utm_campaign=uncensored-ai-api)

Use [issues](https://github.com/UncensoredLabs/uncensored-ai-api/issues) for reproducible documentation problems and example improvements. Keep account, payment and vulnerability details out of public issues; see [support and security reporting](SECURITY.md).

## License

The original documentation and example code in this repository are [MIT licensed](LICENSE). That license does not cover hosted platform source, model weights, provider services or third-party trademarks.
