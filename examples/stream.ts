// Run: npx tsx examples/stream.ts. Partial text is not proof of completion.
import OpenAI from 'openai';

if (!process.env.UNCENSOREDLABS_API_KEY) throw new Error('Set UNCENSOREDLABS_API_KEY');
const client = new OpenAI({ apiKey: process.env.UNCENSOREDLABS_API_KEY,
  baseURL: 'https://uncensoredlabs.dev/v1', maxRetries: 0, timeout: 600_000 });

let finished = false;
try {
  const stream = await client.chat.completions.create({
    model: process.env.UNCENSOREDLABS_MODEL ?? 'deepseek-v4.1-flash-1017-abliterated',
    messages: [{ role: 'user', content: 'Describe a practical patch-review workflow for a security engineer.' }],
    max_tokens: 1024,
    stream: true,
    stream_options: { include_usage: true },
  });
  for await (const chunk of stream) {
    for (const choice of chunk.choices) {
      if (choice.delta.content) process.stdout.write(choice.delta.content);
      if (choice.finish_reason) {
        finished = true;
        console.log('\nFinish reason:', choice.finish_reason);
      }
    }
    if (chunk.usage) console.log('\nUsage:', chunk.usage);
  }
  if (!finished) throw new Error('Stream ended without a finish reason; the response may be incomplete.');
} catch (error) {
  console.error('\nStream failed. Keep partial text labeled incomplete; check account activity before retrying.');
  throw error;
}
