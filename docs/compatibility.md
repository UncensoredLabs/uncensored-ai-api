# Compatibility and content handling

## Supported public API routes

Base URL: `https://uncensoredlabs.dev/v1` (machine-readable schema at [`https://uncensoredlabs.dev/openapi.json`](https://uncensoredlabs.dev/openapi.json)).

- `GET /v1/models` — Live catalog with pricing, capabilities, limits, and `reasoning_efforts`
- `GET /v1/models/{id}` — Single model metadata
- `GET /v1/credits` — Authenticated wallet balance, reserved hold, and available credit
- `GET /v1/key` — Authenticated application key metadata, spend limit, remaining allowance, and active plan discount
- `POST /v1/chat/completions` — OpenAI Chat Completions (JSON or SSE streaming)
- `POST /v1/responses` — Stateless OpenAI Responses API (JSON or SSE streaming; compatible with OpenAI Codex CLI)
- `POST /v1/messages` — Anthropic Messages API (JSON or SSE streaming; compatible with Claude Code)

Authenticate requests with `Authorization: Bearer YOUR_APPLICATION_API_KEY`. On `/v1/messages`, `x-api-key: YOUR_APPLICATION_API_KEY` is also accepted.

Embeddings and image/audio generation are not provided. Stateful server-side conversation storage (`store: true` / `previous_response_id`) is not supported because application servers do not store prompts or replies.

## Content, tools, vision and limits

- **Text & tools:** Text messages, structured JSON outputs (`response_format`), reasoning controls (`reasoning_effort`), and function tool calls are supported. Keep assistant tool calls and their corresponding tool results together in the message history. Validate model-generated tool arguments; a tool suggestion is not authorization to execute it.
- **Vision / images:** Ten of the eleven catalog models accept image inputs (inline base64 PNG, JPEG, WebP, or GIF up to **5 MB** per image). Public HTTPS URLs are also accepted except on `qwen4-35b-a3b-abliterated`, `mistral-5-nano-abliterated`, and `muse-glimmer-1.5-abliterated`, which require inline base64 data URIs. Models without `"images"` in `capabilities` (`glm-5.3-abliterated`) reject image requests with HTTP `400` without discarding images or reserving credit. `kimi-k3.1-pro` enforces a **10-image maximum** and `kimi-k3.1-pro-abliterated` enforces a **32-image maximum** per request across the full message history, rejecting larger image counts with HTTP `400` before reserving credit.
- **Request size & output limits:** Both `max_tokens` and `max_completion_tokens` are accepted (`max_completion_tokens` takes precedence if both are sent; omitting both defaults up to 32,768 tokens, stepping down to 1,024 for smaller balances). Unknown fields can be rejected. Supported fields and behavior are documented in the [live compatibility guide](https://uncensoredlabs.dev/docs/openai-compatibility). API requests have a **90 MiB** serialized body ceiling (browser Chat uses an **8 MiB** ceiling) and a **10-minute** overall request deadline in addition to model context and output limits.

## Privacy

UncensoredLabs application servers do not store prompts, model responses, or tool-call content, and never use customer data for training. Optional saved Chat history stays only in your browser (IndexedDB) when enabled. Account, usage, financial and security metadata are handled separately; this is not a promise of no metadata or anonymous access. Inference runs across our compute infrastructure and subprocessors; see our privacy and data retention policies for infrastructure boundaries.

Read the current [privacy policy](https://uncensoredlabs.dev/privacy) and [data retention policy](https://uncensoredlabs.dev/retention) before sending sensitive data. Keep credentials in environment variables or a secret manager and redact them from screenshots, logs and issues.

## Model behavior

Models can make factual or coding mistakes, truncate output, refuse a prompt or become temporarily unavailable. Reduced refusal behavior is not a quality benchmark or a guarantee. Evaluate generated code and instructions before using them in a real system.
