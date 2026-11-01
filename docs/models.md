# Models, pricing and performance

The exact IDs and USD rates are in the [README catalog](../README.md#models). They were checked against `GET https://uncensoredlabs.dev/v1/models` on November 1, 2026. You can retrieve the current catalog without making a paid completion:

```bash
curl --fail-with-body https://uncensoredlabs.dev/v1/models
curl --fail-with-body https://uncensoredlabs.dev/v1/models/glm-5.3-abliterated
```

The catalog includes `context_length`, `max_output_tokens`, `capabilities` and `pricing`. Pricing integers are nano-USD per million tokens; divide by **1,000,000,000** to obtain USD per million tokens. These are rates, not the price of an individual token.

| Model page | API ID |
| --- | --- |
| [DeepSeek V4 Pro Uncensored](https://uncensoredlabs.dev/models/deepseek-v4-pro-uncensored) | `deepseek-v4-pro-uncensored` |
| [DeepSeek V4.1 Flash 1017 Abliterated](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-1017-abliterated) | `deepseek-v4.1-flash-1017-abliterated` |
| [DeepSeek V4.1 Flash Abliterated](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-abliterated) | `deepseek-v4.1-flash-abliterated` |
| [DeepSeek V4.1 Flash Abliterated Fast](https://uncensoredlabs.dev/models/deepseek-v4.1-flash-abliterated-fast) | `deepseek-v4.1-flash-abliterated-fast` |
| [GLM-5.3 Abliterated](https://uncensoredlabs.dev/models/glm-5.3-abliterated) | `glm-5.3-abliterated` |
| [GLM-5.3 Uncensored](https://uncensoredlabs.dev/models/glm-5.3-uncensored) | `glm-5.3-uncensored` |

## Limits and capabilities

All six list a **1,000,000-token context**, text input, streaming and function tools. GLM-5.3 Abliterated permits up to **130,000 output tokens**; the other five permit **65,536**. Use `max_tokens` or `max_completion_tokens`, not both. The API defaults to a 1,024-token ceiling when neither is supplied; browser Chat settings are separate.

Advertised maxima are service limits, not full-length benchmarks. Large inputs/outputs need sufficient credit reservations and must fit provider context accounting. Images, audio, embeddings, the Responses API and Anthropic Messages are not supported endpoints here.

## Performance: read live observations

[Live model table](https://uncensoredlabs.dev/models) · [Public performance JSON](https://uncensoredlabs.dev/api/model-performance)

We link live observations rather than freezing a changing speed or availability claim into this README. The performance response includes per-model `tokensPerSecond`, `ttftEstimateMs`, `successRate`, `status`, `checkedAt`, estimation flags and sample information.

Read the timestamp and flags together. Some values are estimates from short synthetic checks; provider-check latency is a proxy rather than measured generation TTFT, and request success rate is not time-based uptime. There is no fixed tokens/second or latency guarantee. A model can be listed in the catalog while its latest upstream check fails.

For a decision, test your own workload with a bounded output limit. Compare visible first-text latency, end-to-end time, output quality and actual billed usage. Do not label an editorial recommendation as an independently measured benchmark.
