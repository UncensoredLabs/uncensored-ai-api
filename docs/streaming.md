# Streaming responses

Send `stream: true` to `POST https://uncensoredlabs.dev/v1/chat/completions` (SSE streaming is also supported on `/v1/messages` and `/v1/responses`). The connection returns server-sent events (SSE). Visible answer text arrives through `choices[].delta.content`, while reasoning models can emit thinking tokens in `choices[].delta.reasoning_content` before the first visible answer token.

Use [stream.py](../examples/stream.py) or [stream.ts](../examples/stream.ts). Both disable automatic retries, display text as it arrives and request usage with `stream_options: {"include_usage": true}`. A usage-only event can have an empty `choices` array.

## cURL

```bash
curl --no-buffer --fail-with-body https://uncensoredlabs.dev/v1/chat/completions \
  -H "Authorization: Bearer $UNCENSOREDLABS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"deepseek-v4.1-flash-1214-abliterated","messages":[{"role":"user","content":"Explain how a security patch can fix the symptom but miss the root cause."}],"stream":true,"stream_options":{"include_usage":true},"max_tokens":1024}'
```

The normal Chat Completions wire format is `data: {JSON}` followed by a blank line, ending with `data: [DONE]`. An SDK handles framing for you. A custom parser must handle events split across network chunks, multiple events in one chunk, empty choices, error objects and connection failures. Do not parse each network chunk as one JSON document.

## Detect incomplete output

- Inspect `finish_reason`: `length` means the output limit was reached (increase `max_tokens` or lower `reasoning_effort` if reasoning consumed the budget); `tool_calls` means the application must handle the tools.
- Catch errors while iterating, not only when opening the stream. HTTP 200 can precede a later streaming error.
- Keep partial text when useful, but label it incomplete when generation fails.
- Do not automatically replay a failed billable request. Check activity and [billing state](errors-and-billing.md); failed requests with zero delivered output charge $0 and release automatically within two minutes, while mid-stream disconnects after partial output settle on estimated usage.
- The gateway has a ten-minute request deadline. That is a ceiling, not a promised response time.

The examples print text; they do not execute tool calls. A tool-enabled app must validate arguments and explicitly authorize side effects before executing tools.
