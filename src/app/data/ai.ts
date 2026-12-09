import { getApiKey } from './db';

export type ChatMsg = { role: 'user' | 'assistant'; text: string };

const MODEL = 'gemini-3.5-flash-lite';

// Gemini needs the history to start with a user turn (drops the greeting bubble).
function normalize(messages: ChatMsg[]): ChatMsg[] {
  const clean = messages.filter(m => m.text && m.text.trim());
  const first = clean.findIndex(m => m.role === 'user');
  return first >= 0 ? clean.slice(first).slice(-20) : [];
}

/**
 * Main path: the server proxy at /api/chat (key stored on the hosting).
 * Fallback: a key saved in the admin panel in this browser (for hosts without functions).
 */
export async function callAI(system: string, messages: ChatMsg[], maxTokens = 1500): Promise<string> {
  const history = normalize(messages);
  if (history.length === 0) throw new Error('Напишите вопрос.');

  // 1) Server proxy
  let proxyMissing = false;
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ system, messages: history, maxTokens }),
    });
    const isJson = (res.headers.get('content-type') || '').includes('application/json');
    if (isJson) {
      const data = await res.json();
      if (res.ok) return data.text ?? 'Нет ответа';
      if (res.status !== 503) throw new Error(data?.error ?? `Ошибка (${res.status})`);
      proxyMissing = true; // server reachable, but no key configured there
    } else {
      proxyMissing = true; // no functions on this host (static hosting / vite dev)
    }
  } catch (e) {
    if (e instanceof Error && !/Failed to fetch|NetworkError|network/i.test(e.message) && !proxyMissing) throw e;
    proxyMissing = true;
  }

  // 2) Local key fallback
  const key = getApiKey();
  if (!key) {
    throw new Error('ИИ пока не настроен. Попросите администратора добавить ключ.');
  }

  if (key.startsWith('sk-') || key.startsWith('fllm-') || key.startsWith('fre-')) {
    const res = await fetch('https://api.freellmapi.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: 'auto',
        messages: [{ role: 'system', content: system }, ...history.map(m => ({ role: m.role, content: m.text }))],
        max_tokens: maxTokens, temperature: 0.7,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
    return data.choices?.[0]?.message?.content ?? 'Нет ответа';
  }

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: system }] },
      contents: history.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
      generationConfig: { maxOutputTokens: maxTokens, temperature: 0.7 },
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? 'Нет ответа';
}
