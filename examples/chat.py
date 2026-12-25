"""Run: python examples/chat.py (requires openai and an application API key)."""
import os
from openai import OpenAI, APIStatusError

client = OpenAI(
    api_key=os.environ["UNCENSOREDLABS_API_KEY"],
    base_url="https://uncensoredlabs.dev/v1",
    max_retries=0,
    timeout=600.0,
)

try:
    response = client.chat.completions.create(
        model=os.getenv("UNCENSOREDLABS_MODEL", "deepseek-v4.1-flash-1214-abliterated"),
        messages=[{"role": "user", "content": "Review an admin console that renders customer comments as HTML. Explain the trust boundary, exploit prerequisites and regression tests for its fix."}],
        max_tokens=1024,
    )
    print(response.choices[0].message.content or "")
    if response.usage:
        print("Usage:", response.usage.model_dump())
except APIStatusError as error:
    print("HTTP status:", error.status_code)
    print("Diagnostic ID:", error.response.headers.get("x-diagnostic-id"))
    print("Error:", error.body)
    print("Retry-After:", error.response.headers.get("retry-after"))
    raise SystemExit(1) from None
