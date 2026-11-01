# Errors, reservations and retries

Errors before streaming use an `error` object with `message`, `type` and `code`. Read `code` as well as the HTTP status. Messages are explanations, not a stable schema to match against.

| HTTP status | Common cause | Next step |
| --- | --- | --- |
| 400 | Invalid field, protocol, capability or output limit | Correct the request; do not retry unchanged |
| 401 | Missing or invalid application API key | Check the key and Authorization header |
| 402 | Available credit or key spending cap is insufficient | Check balance, holds and key cap; lower the output budget if appropriate |
| 403 | Permission or model restriction; trial identity proof required | Check access; complete verification in Settings when requested |
| 404 | Unsupported endpoint or unknown model | Check `/v1` and exact catalog ID |
| 409 | Conflicting request/accounting state | Inspect activity before submitting another request |
| 413 | Request body exceeds the size ceiling | Reduce the serialized request (current ceiling: 4 MiB) |
| 429 | Gateway account/key rate or concurrency limit | Honor `Retry-After` and reduce parallelism |
| 5xx | Provider failure, provider rate limit, timeout or gateway error | Inspect the code, retry guidance and activity; do not replay blindly |

An `upstream_rate_limited` error means the inference provider is rate limited; it can be surfaced as 503. That differs from gateway 429 limits. Retry guidance can include `Retry-After` and `X-Should-Retry`. The examples disable SDK automatic retries to keep this decision explicit.

After a stream has started, HTTP status cannot describe a later failure. Catch errors throughout stream iteration and preserve incomplete-output state. Partial output does not prove successful settlement.

## How credit works

- Top up a prepaid balance; custom purchases start at $3.
- A request reserves enough credit for its output budget and the applicable conservative input bound before it is sent upstream.
- Verified usage determines the final charge; unused reservation is released.
- Some models reserve against their full context window. A $0.10 balance therefore does not cover every model/request even with a short prompt. The Flash 1017 model used in these examples supports request-sized input reservations.
- Key spending caps and active plan discounts are separate from wallet balance. Check them in the dashboard.
- Eligible new trial gifts are subject to repeat-trial checks. A verification request does not remove purchased credit or ban the account.

Server/provider failures without settled usage are eligible for automatic hold write-off after five minutes. Cleanup runs periodically; client cancellations are excluded. Inspect the actual state in account activity, and contact support if a hold remains unexpectedly. A release policy is not permission to replay failed requests automatically.

Never send your full API key or account sign-in key in an issue. For support, provide the request ID, UTC time, model, error code and whether it streamed, with private details redacted.

[Live billing documentation](https://uncensoredlabs.dev/docs/billing) · [Live error documentation](https://uncensoredlabs.dev/docs/errors)
