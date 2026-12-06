// Run: npx tsx examples/chat.ts
import OpenAI from 'openai';

if (!process.env.UNCENSOREDLABS_API_KEY) throw new Error('Set UNCENSOREDLABS_API_KEY');
const client = new OpenAI({
  apiKey: process.env.UNCENSOREDLABS_API_KEY,
  baseURL: 'https://uncensoredlabs.dev/v1',
  maxRetries: 0,
  timeout: 600_000,
});

try {
  const response = await client.chat.completions.create({
    model: process.env.UNCENSOREDLABS_MODEL ?? 'deepseek-v4.1-flash-1017-abliterated',
    messages: [{ role: 'user', content: 'Review an admin console that renders customer comments as HTML. Explain the trust boundary, exploit prerequisites and regression tests for its fix.' }],
    max_tokens: 1024,
  });
  console.log(response.choices[0]?.message.content ?? '');
  console.log('Usage:', response.usage);
} catch (error) {
  if (!(error instanceof OpenAI.APIError)) throw error;
  console.error('HTTP status:', error.status);
  console.error('Diagnostic ID:', error.headers?.get('x-diagnostic-id'));
  console.error('Error:', error.error);
  console.error('Retry-After:', error.headers?.get('retry-after'));
  process.exitCode = 1;
}
