# Models, pricing and performance

The exact IDs and USD rates are in the [README catalog](../README.md#models) and on the [pricing page](https://uncensoredlabs.dev/pricing). They were checked against `GET https://uncensoredlabs.dev/v1/models` on **December 6, 2026**. You can retrieve the current catalog without making a paid completion:

```bash
curl --fail-with-body https://uncensoredlabs.dev/v1/models
curl --fail-with-body https://uncensoredlabs.dev/v1/models/qwen4-35b-a3b-abliterated
```

The catalog includes `context_length`, `max_output_tokens`, `capabilities`, `reasoning_efforts`, `input_reservation_mode`, and `pricing`. Pricing integers are nano-USD per million tokens; divide by **1,000,000,000** to obtain USD per million tokens. These are rates, not the price of an individual token.

| Model page | API ID | Classification | Max output | Vision (`images`) | Reasoning efforts |
| --- | --- | --- | ---: | :---: | --- |
| [DeepSeek V4.1 Flash 1017](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-fast) | `deepseek-v4.1-flash-fast` | Standard | 262,144 | Yes | `none`, `low`, `high`, `max` |
| [MiniMax M3.1 Flash](https://uncensoredlabs.dev/models/minimax-m3.1-flash) | `minimax-m3.1-flash` | Standard | 512,000 | Yes | `low`, `high`, `max` |
| [Qwen4 35B A3B Abliterated](https://uncensoredlabs.dev/models/qwen4-35b-a3b-abliterated) | `qwen4-35b-a3b-abliterated` | Abliterated | 131,072 | Yes | `low`, `high`, `max` |
| [DeepSeek V4.1 Flash 1017 Abliterated](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-1017-abliterated) | `deepseek-v4.1-flash-1017-abliterated` | Abliterated | 131,072 | Yes | `none`, `low`, `high`, `max` |
| [DeepSeek V4.1 Flash 1017 Fast Abliterated](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-abliterated-fast) | `deepseek-v4.1-flash-abliterated-fast` | Abliterated | 65,536 | Yes | `none`, `low`, `high`, `max` |
| [GLM-5.3 Flash Abliterated](https://uncensoredlabs.dev/models/glm-5.3-flash-abliterated) | `glm-5.3-flash-abliterated` | Abliterated | 131,072 | Yes | `low`, `high`, `max` |
| [Kimi K3.1 Pro](https://uncensoredlabs.dev/models/kimi-k3.1-pro) | `kimi-k3.1-pro` | Standard | 131,072 | Yes (max 10/req) | `low`, `high`, `max` |
| [GLM-5.3 Abliterated](https://uncensoredlabs.dev/models/glm-5.3-abliterated) | `glm-5.3-abliterated` | Abliterated | 131,072 | No | `low`, `high`, `max` |
| [Kimi K3.1 Pro Abliterated](https://uncensoredlabs.dev/models/kimi-k3.1-pro-abliterated) | `kimi-k3.1-pro-abliterated` | Abliterated | 131,072 | Yes (max 10/req) | `low`, `high`, `max` |

## Limits and capabilities

- **Context & output:** All nine catalog entries list a **1,048,576-token (1M) context**, text input, streaming, function tools, and reasoning controls (`reasoning_effort`). Output limits range from **65,536** to **512,000** tokens by model. Use `max_tokens` or `max_completion_tokens`, not both. The API defaults to a 1,024-token ceiling when neither is supplied; browser Chat settings are separate.
- **Vision / image input:** Eight of the nine models support image input (`image_url` in Chat Completions, `input_image` in Responses, `image` in Anthropic Messages; inline base64 PNG/JPEG/WebP/GIF up to 5 MB each or public HTTPS URLs). `kimi-k3.1-pro` and `kimi-k3.1-pro-abliterated` support at most **10 images per request** across the conversation history; exceeding this limit returns HTTP `400` without reserving credit. Requests with images reserve against the model's full context window.
- **Protocols:** `POST /v1/chat/completions`, stateless `POST /v1/responses`, and `POST /v1/messages` are supported across the catalog. Audio generation/transcription and embeddings are not supported.
- **Reservations:** Advertised maxima are service limits, not full-length benchmarks. Most text requests use request-sized (`utf8`) input reservations; `kimi-k3.1-pro` and any request containing images reserve full context. Large inputs/outputs need sufficient credit reservations and must fit provider context accounting.

## Performance: read live observations

[Live model table](https://uncensoredlabs.dev/models) · [Live platform analytics](https://uncensoredlabs.dev/analytics) · [Pricing](https://uncensoredlabs.dev/pricing) · [Public performance JSON](https://uncensoredlabs.dev/api/model-performance)

We link live observations rather than freezing a changing speed or availability claim into this repository. The performance response includes per-model `tokensPerSecond`, `ttftEstimateMs`, `successRate`, `status`, `checkedAt`, estimation flags and sample information.

Read the timestamp and flags together. Some values are estimates from short synthetic checks; provider-check latency is a proxy rather than measured generation TTFT, and request success rate is not time-based uptime. There is no fixed tokens/second or latency guarantee. A model can be listed in the catalog while its latest upstream check fails.

For a decision, test your own workload with a bounded output limit. Compare visible first-text latency, end-to-end time, output quality and actual billed usage. Do not label an editorial recommendation as an independently measured benchmark.
