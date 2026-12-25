"""Run: python examples/stream.py. Partial text is not proof of completion."""
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["UNCENSOREDLABS_API_KEY"],
    base_url="https://uncensoredlabs.dev/v1",
    max_retries=0,
    timeout=600.0,
)

finished = False
try:
    with client.chat.completions.create(
        model=os.getenv("UNCENSOREDLABS_MODEL", "deepseek-v4.1-flash-1214-abliterated"),
        messages=[{"role": "user", "content": "Describe a practical patch-review workflow for a security engineer."}],
        max_tokens=1024,
        stream=True,
        stream_options={"include_usage": True},
    ) as stream:
        for chunk in stream:
            for choice in chunk.choices:
                if choice.delta.content:
                    print(choice.delta.content, end="", flush=True)
                if choice.finish_reason:
                    finished = True
                    print("\nFinish reason:", choice.finish_reason)
            if chunk.usage:
                print("\nUsage:", chunk.usage.model_dump())
    if not finished:
        raise RuntimeError("Stream ended without a finish reason; the response may be incomplete.")
except Exception:
    print("\nStream failed. Keep any partial text labeled incomplete; check account activity before retrying.")
    raise
