# Errors, reservations and retries

Errors before streaming use an `error` object with `message`, `type`, `code`, and `diagnostic_id` (also returned in the `X-Diagnostic-ID` response header). Read `code` as well as the HTTP status. Messages are explanations, not a stable schema to match against.

| HTTP status | Common cause | Next step |
| --- | --- | --- |
| 400 | Invalid field, protocol, capability, output limit, or model image count limit (e.g. >10 images on `kimi-k3.1-pro`, >32 on `kimi-k3.1-pro-abliterated`) | Correct the request (`param` shows the failing field); do not retry unchanged (`credit_reserved: false`) |
| 401 | Missing or invalid application API key | Check the key and `Authorization` / `x-api-key` header |
| 402 | Available credit or key spending cap is insufficient | Check balance, holds, and key cap via `/v1/key` or the dashboard; lower `max_tokens` or top up |
| 403 | Permission/model allowlist restriction, trial verification, or `free_tier_verification_required` | Check access; verify your email in Settings when requested |
| 404 | Unsupported endpoint or unknown model | Check `/v1` route and exact catalog ID from `/v1/models` |
| 408 | Request or inference response timeout | Inspect activity and `diagnostic_id` before deciding whether to retry |
| 409 | Conflicting idempotency key or accounting state | Inspect activity before submitting another request |
| 413 | Request body exceeds the size ceiling | Reduce the serialized request (API ceiling: **90 MiB**; browser Chat ceiling: **8 MiB**; **5 MB** per inline image) |
| 415 | Missing or unsupported `Content-Type` header | Send `Content-Type: application/json` |
| 429 | Gateway account/key rate, concurrency, or free-tier limit (`free_tier_rpm_exceeded`, `free_tier_concurrency_exceeded`) | Honor `Retry-After` and reduce parallelism |
| 5xx | Inference backend failure, `model_temporarily_unavailable` (temporary capacity limit or outage), `504` timeout, or API error | Inspect `code`, `diagnostic_id`, retry guidance, and account activity; do not replay blindly |

A `model_temporarily_unavailable` error (HTTP `502` or `503`) indicates temporary capacity throttling or a model outage; that differs from `429` account/key rate limits. Retry guidance can include `Retry-After` and `X-Should-Retry`. The examples disable SDK automatic retries to keep this decision explicit.

After a stream has started, HTTP status cannot describe a later failure. Catch errors throughout stream iteration and preserve incomplete-output state. Partial output does not prove successful settlement.

## How credit works

- **Free tier (`:free`):** `qwen4-35b-a3b-abliterated`, `mistral-5-nano-abliterated`, and `muse-glimmer-1.5-abliterated` include limited-time `$0` free-tier access for verified email accounts (up to 10 RPM, 2 concurrent requests, 262,144 context tokens, and 32,768 output tokens).
- **Trial credit:** Eligible new accounts receive **$0.10 in non-expiring trial credit**; repeat-trial signals can require verification. A verification request does not remove purchased credit or ban the account.
- **Top-ups & packages:** Pay-as-you-go crypto top-ups start at **$3** (OxaPay) or **$6** (NOWPayments XMR; credits never expire). Optional 30-day usage-discount packages (**Developer** $20 / 2.5% off, **Growth** $50 / 5% off, **Scale** $200 / 10% off + priority) apply automatic percentage discounts across metered token charges.
- **Reservations:** Before starting inference on a paid request, the API reserves enough credit for the output budget and conservative input bound. All eleven live catalog models currently use request-sized (`utf8`) input holds for text requests (check `input_reservation_mode` on `/v1/models`); requests containing images reserve against full context. A small `$0.10` balance therefore does not cover every model or image request.
- **Settlement:** Verified token usage determines the final charge; unused reservation is released immediately on settlement. If a streaming connection drops mid-generation after partial output has been emitted, settlement uses estimated token counts for the delivered output.
- **Programmatic balance checks:** Call `GET /v1/credits` or `GET /v1/key` with your application key to inspect `available_usd`, `reserved_usd`, `remaining_spend_limit_usd`, and active plan discount without making an inference call.
- **Automatic hold release:** Failed requests with zero delivered output charge **$0** and are automatically released within **two minutes (120 seconds)** by the periodic billing sweep. Inspect actual state in account activity, and contact support with the `diagnostic_id` if a hold remains unexpectedly. A release policy is not permission to replay failed requests automatically.

Never send your full API key or account sign-in key in an issue. For support, provide the `diagnostic_id` (or `X-Request-ID`), UTC time, model, error code and whether it streamed, with private details redacted.

[Live billing documentation](https://uncensoredlabs.dev/docs/billing) · [Live error documentation](https://uncensoredlabs.dev/docs/errors) · [Pricing](https://uncensoredlabs.dev/pricing)
