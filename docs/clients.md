# Connect your coding and chat clients

Use these shared values:

| Setting | Value |
| --- | --- |
| Protocols | OpenAI **Chat Completions** (`/v1/chat/completions`), stateless **OpenAI Responses** (`/v1/responses`), and **Anthropic Messages** (`/v1/messages`) |
| Base URL | `https://uncensoredlabs.dev/v1` (or `https://uncensoredlabs.dev` for Anthropic SDKs that append `/v1/messages`) |
| Key | An application API key from Dashboard → API keys |
| Example model ID | `deepseek-v4.1-flash-1214-abliterated` (or `qwen4-35b-a3b-abliterated:free`) |
| Context | `1048576` (1M tokens across all catalog models; `262144` on `:free` tier) |
| Initial output budget | `4096` (lower it for a small balance) |
| Image input | Supported on 9 of 10 models (off on `glm-5.3-abliterated`; base64 data URIs only on `qwen4-35b-a3b-abliterated` and `mistral-5-nano-abliterated`; max 32 images/req on `kimi-k3.1-pro-abliterated`, max 10/req on `kimi-k3.1-pro`) |

Tool calling is listed for all ten models. Client support still depends on its version and protocol. These are independent integrations, not claims of partnership or certification. Start in a disposable project with manual approval for file writes and shell commands.

## Claude Code (Anthropic Messages `/v1/messages`)

Point Claude Code at UncensoredLabs by setting `ANTHROPIC_BASE_URL` and `ANTHROPIC_API_KEY` in your shell environment (or `~/.claude/settings.json` under `env`). Do not append `/v1` to `ANTHROPIC_BASE_URL`; the Anthropic SDK appends `/v1/messages` automatically.

```bash
export ANTHROPIC_BASE_URL="https://uncensoredlabs.dev"
export ANTHROPIC_API_KEY="YOUR_APPLICATION_API_KEY"
export ANTHROPIC_MODEL="deepseek-v4.1-flash-1214-abliterated"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="qwen4-35b-a3b-abliterated"
export ANTHROPIC_DEFAULT_SONNET_MODEL="deepseek-v4.1-flash-1214-abliterated"
export ANTHROPIC_DEFAULT_OPUS_MODEL="glm-5.4-abliterated"
claude
```

[UncensoredLabs Claude Code guide](https://uncensoredlabs.dev/docs/claude-code)

## OpenAI Codex CLI (OpenAI Responses `/v1/responses`)

Add UncensoredLabs as a custom provider in `~/.codex/config.toml` using `wire_api = "responses"` and export `UNCENSOREDLABS_API_KEY` in your shell:

```toml
model_provider = "uncensoredlabs"
model = "deepseek-v4.1-flash-1214-abliterated"

[model_providers.uncensoredlabs]
name = "UncensoredLabs"
base_url = "https://uncensoredlabs.dev/v1"
env_key = "UNCENSOREDLABS_API_KEY"
wire_api = "responses"
```

UncensoredLabs serves `/v1/responses` in stateless zero-retention mode (`store: false`); pass full conversation history in `input`.

[UncensoredLabs Codex CLI guide](https://uncensoredlabs.dev/docs/codex)

## Cline

Select **OpenAI Compatible** in provider settings and enter `https://uncensoredlabs.dev/v1`, your application key, and an exact catalog model ID. If Plan and Act have separate configurations, set both. Start with a bounded output limit (`4096`); enable image support only for models with `"images"` in `/v1/models`.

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
    model: deepseek-v4.1-flash-1214-abliterated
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
  "model": "uncensoredlabs/deepseek-v4.1-flash-1214-abliterated",
  "provider": {
    "uncensoredlabs": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "UncensoredLabs",
      "options": {
        "baseURL": "https://uncensoredlabs.dev/v1",
        "apiKey": "{env:UNCENSOREDLABS_API_KEY}"
      },
      "models": {
        "deepseek-v4.1-flash-1214-abliterated": {
          "name": "DeepSeek V4.1 Flash 1214 Abliterated"
        }
      }
    }
  }
}
```

OpenCode v2 has a different provider configuration; use the version-specific [UncensoredLabs OpenCode guide](https://uncensoredlabs.dev/docs/opencode) and [official provider documentation](https://opencode.ai/docs/providers/). Do not combine schemas from different major versions.

## Official plugins & other integrations

Dedicated open-source plugins maintained under this organization:

- [dify-plugin-uncensoredlabs](https://github.com/UncensoredLabs/dify-plugin-uncensoredlabs) — Official Dify model provider plugin for workflows, chatflows, and agents
- [SillyTavern-UncensoredLabs](https://github.com/UncensoredLabs/SillyTavern-UncensoredLabs) — Official SillyTavern 1.20.0+ Custom Provider extension with `/v1/models` discovery
- [inspect-uncensoredlabs](https://github.com/UncensoredLabs/inspect-uncensoredlabs) — Official UK AISI Inspect AI Model API extension (`uncensoredlabs/<model>`)

Step-by-step setup guides are maintained on the live docs site:

- **Coding agents:** [Cursor](https://uncensoredlabs.dev/docs/cursor), [Roo Code](https://uncensoredlabs.dev/docs/roo-code), [Kilo Code](https://uncensoredlabs.dev/docs/kilo-code), [Aider](https://uncensoredlabs.dev/docs/aider), [DeepSeek Harness](https://uncensoredlabs.dev/docs/deepseek-harness)
- **SDKs & gateways:** [OpenAI SDK](https://uncensoredlabs.dev/docs/openai-sdk), [Anthropic SDK](https://uncensoredlabs.dev/docs/anthropic-sdk), [LiteLLM](https://uncensoredlabs.dev/docs/litellm), [Vercel AI SDK](https://uncensoredlabs.dev/docs/vercel-ai-sdk), [LangChain](https://uncensoredlabs.dev/docs/langchain)
- **Chat frontends:** [SillyTavern](https://uncensoredlabs.dev/docs/sillytavern), [Open WebUI](https://uncensoredlabs.dev/docs/open-webui), [LibreChat](https://uncensoredlabs.dev/docs/librechat), [LobeChat](https://uncensoredlabs.dev/docs/lobechat), [JanitorAI](https://uncensoredlabs.dev/docs/janitor-ai)
- **Workflow & agent runtimes:** [n8n](https://uncensoredlabs.dev/docs/n8n), [OpenClaw](https://uncensoredlabs.dev/docs/openclaw)

If a client receives HTTP `400`, inspect the returned `param` and `message` (and `diagnostic_id`) to see which unsupported field or limit triggered it. Do not blindly retry or strip tool history from a running conversation. See [compatibility](compatibility.md) and [errors](errors-and-billing.md).
