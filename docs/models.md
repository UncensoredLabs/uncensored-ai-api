# Models, pricing and performance

The exact IDs and USD rates are in the [README catalog](../README.md#models) and on the [pricing page](https://uncensoredlabs.dev/pricing). They were checked against `GET https://uncensoredlabs.dev/v1/models` on **December 30, 2026**. You can retrieve the current catalog without making a paid completion:

```bash
curl --fail-with-body https://uncensoredlabs.dev/v1/models
curl --fail-with-body https://uncensoredlabs.dev/v1/models/qwen4-35b-a3b-abliterated
```

The catalog includes `context_length`, `max_output_tokens`, `capabilities`, `reasoning_efforts`, `input_reservation_mode`, `pricing`, and (where active) `free_tier`. Pricing integers are nano-USD per million tokens (`input_nano_per_million`, `cached_nano_per_million`, `output_nano_per_million`); divide by **1,000,000,000** to obtain USD per million tokens. These are rates, not the price of an individual token.

| Model page | API ID | Classification | Max output | Vision (`images`) | Reasoning efforts | Free tier |
| --- | --- | --- | ---: | :---: | --- | :---: |
| [MiniMax M3.1 Flash](https://uncensoredlabs.dev/models/minimax-m3.1-flash) | `minimax-m3.1-flash` | Standard | 512,000 | Yes | `low`, `high`, `max` | — |
| [Qwen4 35B A3B Abliterated](https://uncensoredlabs.dev/models/qwen4-35b-a3b-abliterated) | `qwen4-35b-a3b-abliterated` | Abliterated | 131,072 | Yes (base64 only) | `none`, `low`, `high`, `max` | `:free` |
| [DeepSeek V4.1 Flash 1214](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-1214) | `deepseek-v4.1-flash-1214` | Standard | 131,072 | Yes | `none`, `low`, `high`, `max` | — |
| [Muse Glimmer 1.5 Abliterated](https://uncensoredlabs.dev/models/muse-glimmer-1.5-abliterated) | `muse-glimmer-1.5-abliterated` | Abliterated | 65,536 | Yes (base64 only) | `low`, `medium`, `high`, `max` | `:free` |
| [Mistral 5 Nano Abliterated](https://uncensoredlabs.dev/models/mistral-5-nano-abliterated) | `mistral-5-nano-abliterated` | Abliterated | 131,072 | Yes (base64 only) | `low`, `high`, `max` | `:free` |
| [DeepSeek V4.1 Flash 1214 Abliterated](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-1214-abliterated) | `deepseek-v4.1-flash-1214-abliterated` | Abliterated | 131,072 | Yes | `none`, `low`, `high`, `max` | — |
| [GLM-5.3 Flash Abliterated](https://uncensoredlabs.dev/models/glm-5.3-flash-abliterated) | `glm-5.3-flash-abliterated` | Abliterated | 131,072 | Yes | `low`, `high`, `max` | — |
| [Kimi K3.1 Pro](https://uncensoredlabs.dev/models/kimi-k3.1-pro) | `kimi-k3.1-pro` | Standard | 131,072 | Yes (max 10/req) | `low`, `high`, `max` | — |
| [GLM-5.3 Abliterated](https://uncensoredlabs.dev/models/glm-5.3-abliterated) | `glm-5.3-abliterated` | Abliterated | 131,072 | No | `low`, `high`, `max` | — |
| [GLM-5.4 Abliterated](https://uncensoredlabs.dev/models/glm-5.4-abliterated) | `glm-5.4-abliterated` | Abliterated | 131,072 | Yes | `low`, `high`, `max` | — |
| [Kimi K3.1 Pro Abliterated](https://uncensoredlabs.dev/models/kimi-k3.1-pro-abliterated) | `kimi-k3.1-pro-abliterated` | Abliterated | 131,072 | Yes (max 32/req) | `low`, `high`, `max` | — |

## Limits and capabilities

- **Context & output:** Ten catalog entries list a **1,048,576-token (1M) context** and `muse-glimmer-1.5-abliterated` lists a **262,144-token context**; all eleven support text input, streaming, function tools, and reasoning controls (`reasoning_effort`). Output limits are **131,072** tokens (**512,000** on `minimax-m3.1-flash` and **65,536** on `muse-glimmer-1.5-abliterated`). Both `max_tokens` and `max_completion_tokens` are accepted (`max_completion_tokens` takes precedence if both are sent). When neither is supplied, the API defaults to an affordable output budget up to **32,768** tokens (stepping down to **1,024** tokens for smaller balances); browser Chat settings are separate.
- **Free tier (`:free`):** `qwen4-35b-a3b-abliterated`, `mistral-5-nano-abliterated`, and `muse-glimmer-1.5-abliterated` include a limited-time `$0` free tier for verified email accounts (also selectable with the `:free` suffix): **10 RPM**, **2 concurrent requests**, **262,144** context tokens, and **32,768** max output tokens.
- **Vision / image input:** Ten of the eleven models support image input (`image_url` in Chat Completions, `input_image` in Responses, `image` in Anthropic Messages; inline base64 PNG/JPEG/WebP/GIF up to 5 MB each). Public HTTPS image URLs are also accepted except on `qwen4-35b-a3b-abliterated`, `mistral-5-nano-abliterated`, and `muse-glimmer-1.5-abliterated`, which require inline base64 data URIs. `kimi-k3.1-pro` supports at most **10 images per request** and `kimi-k3.1-pro-abliterated` supports at most **32 images per request** across the conversation history; exceeding these limits returns HTTP `400` without reserving credit. Requests with images reserve against the model's full context window.
- **Protocols:** `POST /v1/chat/completions`, stateless `POST /v1/responses`, and `POST /v1/messages` are supported across the catalog. Audio generation/transcription and embeddings are not supported.
- **Reservations:** Advertised maxima are service limits, not full-length benchmarks. All eleven live catalog models currently use request-sized (`utf8`) input reservations for text requests (check `input_reservation_mode` on `/v1/models`); requests containing images reserve full context. Large inputs/outputs need sufficient credit reservations and must fit model context accounting.

## Performance: read live observations

[Live model table](https://uncensoredlabs.dev/models) · [Benchmarks](https://uncensoredlabs.dev/benchmarks) · [Live platform analytics](https://uncensoredlabs.dev/analytics) · [Pricing](https://uncensoredlabs.dev/pricing) · [Public performance JSON](https://uncensoredlabs.dev/api/model-performance)

We link live observations rather than freezing a changing speed or availability claim into this repository. The performance response includes per-model `tokensPerSecond`, `ttftEstimateMs`, `successRate`, `status`, `checkedAt`, estimation flags and sample information.

Read the timestamp and flags together. Some values are estimates from short synthetic checks; check latency is a proxy rather than measured generation TTFT, and request success rate is not time-based uptime. There is no fixed tokens/second or latency guarantee. A model can be listed in the catalog while its latest health check fails.

For a decision, test your own workload with a bounded output limit. Compare visible first-text latency, end-to-end time, output quality and actual billed usage. Do not label an editorial recommendation as an independently measured benchmark.
