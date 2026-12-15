// Shared fixtures for the concierge node:test files. No network.

// A minimal Claude Messages API stream (text_delta frames + message_stop).
export function claudeSse(text, usage = { input_tokens: 40, cache_read_input_tokens: 900, cache_creation_input_tokens: 0 }) {
  const frames = [
    { type: 'message_start', message: { id: 'msg_test', usage } },
    { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } },
    { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text } },
    { type: 'content_block_stop', index: 0 },
    { type: 'message_delta', delta: { stop_reason: 'end_turn' }, usage: { output_tokens: 30 } },
    { type: 'message_stop' },
  ].map((f) => `event: ${f.type}\ndata: ${JSON.stringify(f)}\n\n`).join('');
  return new Response(frames, { status: 200, headers: { 'content-type': 'text/event-stream' } });
}
