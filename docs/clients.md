# Connect your coding tools

Use these shared values:

| Setting | Value |
| --- | --- |
| Protocol | OpenAI **Chat Completions** |
| Base URL | `https://uncensoredlabs.dev/v1` |
| Key | An application API key from Dashboard → API keys |
| Example model ID | `deepseek-v4.1-flash-1017-abliterated` |
| Context | `1000000` |
| Initial output budget | `4096` (lower it for a small balance) |
| Image input | Off |

Tool support is listed for all six models. Client support still depends on its version and protocol. These are independent integrations, not claims of partnership or certification. Start in a disposable project with manual approval for file writes and shell commands.

## Cline

Select **OpenAI Compatible** in provider settings and enter the base URL, application key and exact model ID above. If Plan and Act have separate configurations, set both. Disable image support; start with a bounded output limit.

[Official Cline provider instructions](https://docs.cline.bot/provider-config/openai-compatible) · [UncensoredLabs guide](https://uncensoredlabs.dev/docs/cline)

## Continue

Merge this model into your existing `config.yaml`. Set the secret locally using Continue's supported secret configuration, such as a git-ignored `.continue/.env` file containing `UNCENSOREDLABS_API_KEY=...`.

```yaml
name: UncensoredLabs
version: 1.0.0
schema: v1
models:
  - name: UncensoredLabs DeepSeek
    provider: openai
    model: deepseek-v4.1-flash-1017-abliterated
    apiBase: https://uncensoredlabs.dev/v1
    apiKey: ${{ secrets.UNCENSOREDLABS_API_KEY }}
    roles: [chat, edit, apply]
    capabilities: [tool_use]
    useResponsesApi: false
    defaultCompletionOptions:
      maxTokens: 4096
```

Keep autocomplete and embeddings on providers that support those endpoints.

[Official Continue provider instructions](https://docs.continue.dev/customize/model-providers/top-level/openai) · [UncensoredLabs guide](https://uncensoredlabs.dev/docs/continue)

## OpenCode v1

Set `UNCENSOREDLABS_API_KEY` in the environment that starts OpenCode, then merge this configuration into `opencode.json`. Do not overwrite unrelated providers.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "uncensoredlabs/deepseek-v4.1-flash-1017-abliterated",
  "provider": {
    "uncensoredlabs": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "UncensoredLabs",
      "options": {
        "baseURL": "https://uncensoredlabs.dev/v1",
        "apiKey": "{env:UNCENSOREDLABS_API_KEY}"
      },
      "models": {
        "deepseek-v4.1-flash-1017-abliterated": {
          "name": "DeepSeek Flash 1017 Abliterated"
        }
      }
    }
  }
}
```

OpenCode v2 has a different provider configuration; use the version-specific [UncensoredLabs OpenCode guide](https://uncensoredlabs.dev/docs/opencode) and [official provider documentation](https://opencode.ai/docs/providers/). Do not combine schemas from different major versions.

## Other clients

A custom URL field alone does not establish compatibility. The client must send Chat Completions, support the selected text/tool format and allow the required model ID. Responses-only or Anthropic-only clients need an adapter; this repository does not provide one.

If a client receives 400, inspect which unsupported field or protocol it sends. Do not blindly retry or strip tool history from a running conversation. See [compatibility](compatibility.md) and [errors](errors-and-billing.md).
