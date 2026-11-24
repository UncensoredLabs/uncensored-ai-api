# Models, pricing and performance

The exact IDs and USD rates are in the [README catalog](../README.md#models) and on the [pricing page](https://uncensoredlabs.dev/pricing). They were checked against `GET https://uncensoredlabs.dev/v1/models` on November 24, 2026. You can retrieve the current catalog without making a paid completion:

```bash
curl --fail-with-body https://uncensoredlabs.dev/v1/models
curl --fail-with-body https://uncensoredlabs.dev/v1/models/glm-5.3-abliterated
```

The catalog includes `context_length`, `max_output_tokens`, `capabilities`, `reasoning_efforts` and `pricing`. Pricing integers are nano-USD per million tokens; divide by **1,000,000,000** to obtain USD per million tokens. These are rates, not the price of an individual token.

| Model page | API ID | Classification | Max output |
| --- | --- | --- | ---: |
| [DeepSeek V4.1 Flash 1017](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-fast) | `deepseek-v4.1-flash-fast` | Standard | 262,144 |
| [MiniMax M3.1 Flash](https://uncensoredlabs.dev/models/minimax-m3.1-flash) | `minimax-m3.1-flash` | Standard | 512,000 |
| [DeepSeek V4.1 Flash 1017 Abliterated](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-1017-abliterated) | `deepseek-v4.1-flash-1017-abliterated` | Abliterated | 131,072 |
| [DeepSeek V4.1 Flash 1017 Fast Abliterated](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-abliterated-fast) | `deepseek-v4.1-flash-abliterated-fast` | Abliterated | 65,536 |
| [GLM-5.3 Flash Abliterated](https://uncensoredlabs.dev/models/glm-5.3-flash-abliterated) | `glm-5.3-flash-abliterated` | Abliterated | 131,072 |
| [Kimi K3.1 Pro](https://uncensoredlabs.dev/models/kimi-k3.1-pro) | `kimi-k3.1-pro` | Standard | 131,072 |
| [GLM-5.3 Uncensored](https://uncensoredlabs.dev/models/glm-5.3-uncensored) | `glm-5.3-uncensored` | Uncensored (legacy) | 131,072 |
| [DeepSeek V4 Pro Uncensored](https://uncensoredlabs.dev/models/deepseek-v4-pro-uncensored) | `deepseek-v4-pro-uncensored` | Uncensored (legacy) | 65,536 |
| [GLM-5.3 Abliterated](https://uncensoredlabs.dev/models/glm-5.3-abliterated) | `glm-5.3-abliterated` | Abliterated | 131,072 |
| [Kimi K3.1 Pro Abliterated](https://uncensoredlabs.dev/models/kimi-k3.1-pro-abliterated) | `kimi-k3.1-pro-abliterated` | Abliterated | 131,072 |

## Limits and capabilities

All ten catalog entries list a **1,048,576-token context**, text input, streaming and function tools. Six models also support `image_url` blocks (see `capabilities` in `/v1/models`). Output limits range from **65,536** to **512,000** tokens by model. Use `max_tokens` or `max_completion_tokens`, not both. The API defaults to a 1,024-token ceiling when neither is supplied; browser Chat settings are separate.

Advertised maxima are service limits, not full-length benchmarks. Large inputs/outputs need sufficient credit reservations and must fit provider context accounting. Audio, embeddings, the Responses API and Anthropic Messages are not supported endpoints here.

## Performance: read live observations

[Live model table](https://uncensoredlabs.dev/models) · [Pricing](https://uncensoredlabs.dev/pricing) · [Public performance JSON](https://uncensoredlabs.dev/api/model-performance)

We link live observations rather than freezing a changing speed or availability claim into this README. The performance response includes per-model `tokensPerSecond`, `ttftEstimateMs`, `successRate`, `status`, `checkedAt`, estimation flags and sample information.

Read the timestamp and flags together. Some values are estimates from short synthetic checks; provider-check latency is a proxy rather than measured generation TTFT, and request success rate is not time-based uptime. There is no fixed tokens/second or latency guarantee. A model can be listed in the catalog while its latest upstream check fails.

For a decision, test your own workload with a bounded output limit. Compare visible first-text latency, end-to-end time, output quality and actual billed usage. Do not label an editorial recommendation as an independently measured benchmark.
