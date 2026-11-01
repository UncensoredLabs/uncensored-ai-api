# Compatibility and content handling

## Supported public inference routes

- `GET /v1/models`
- `GET /v1/models/{id}`
- `POST /v1/chat/completions` — JSON or SSE streaming

Base URL: `https://uncensoredlabs.dev/v1`. Authenticate completions with `Authorization: Bearer YOUR_APPLICATION_API_KEY`.

Use the OpenAI SDK's **Chat Completions** method. OpenAI-compatible here describes that protocol subset, not every endpoint or feature in OpenAI's product. Embeddings, image/audio generation, the Responses API and Anthropic Messages are not provided.

Text messages and function tool calls are supported. Keep assistant tool calls and their corresponding tool results together in the message history. Validate model-generated tool arguments; a tool suggestion is not authorization to execute it.

Supply one output-limit field (`max_tokens` or `max_completion_tokens`). Unknown fields can be rejected. Supported fields and behavior are documented in the [live compatibility guide](https://uncensoredlabs.dev/docs/openai-compatibility). Requests have a 4 MiB serialized body ceiling and a ten-minute deadline in addition to model context and output limits.

## Privacy

UncensoredLabs application servers do not store prompts or responses or use them for training. Optional saved Chat history stays in the browser when enabled. Account, usage, financial and security metadata are handled separately; this is not a promise of no metadata or anonymous access. Inference is processed by an upstream provider, so application content handling is not a blanket assertion about every provider's retention.

Read the current [privacy policy](https://uncensoredlabs.dev/privacy) before sending sensitive data. Keep credentials in environment variables or a secret manager and redact them from screenshots, logs and issues.

## Model behavior

Models can make factual or coding mistakes, truncate output, refuse a prompt or become temporarily unavailable. Reduced refusal behavior is not a quality benchmark or a guarantee. Evaluate generated code and instructions before using them in a real system.
