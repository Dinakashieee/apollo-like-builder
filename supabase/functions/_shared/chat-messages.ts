// Chat history sent by a browser is untrusted: only user and assistant turns are
// accepted, so a caller can never supply or replace the server's instructions.
export type ChatMessage = { role: 'user' | 'assistant'; content: string };

export function sanitizeChatMessages(input: unknown, maxMessages = 12, maxChars = 4000): ChatMessage[] | null {
  if (!Array.isArray(input)) return null;
  const out: ChatMessage[] = [];
  for (const item of input.slice(-maxMessages)) {
    const role = (item as { role?: unknown })?.role;
    const raw = (item as { content?: unknown })?.content;
    if ((role !== 'user' && role !== 'assistant') || typeof raw !== 'string') return null;
    const content = raw.trim();
    if (role === 'user' && content.length > maxChars) return null;
    // Bot replies can legitimately exceed the visitor limit. Keep their history
    // bounded without rejecting every follow-up after one detailed answer.
    const boundedContent = role === 'assistant' ? content.slice(0, maxChars * 4) : content;
    if (boundedContent) out.push({ role, content: boundedContent });
  }
  if (!out.length || out[out.length - 1].role !== 'user') return null;
  return out;
}
