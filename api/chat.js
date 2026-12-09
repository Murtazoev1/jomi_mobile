// Serverless proxy for JOMI AI (Vercel Functions).
// The API key lives in the GEMINI_API_KEY environment variable on the server,
// so students and teachers never need to enter it.

const MODEL = 'gemini-3.5-flash-lite';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return res.status(503).json({ error: 'GEMINI_API_KEY не задан на сервере' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const system = typeof body?.system === 'string' ? body.system.slice(0, 8000) : '';
  const maxTokens = Math.min(Number(body?.maxTokens) || 1500, 4000);
  const raw = Array.isArray(body?.messages) ? body.messages : [];

  // Keep the last 20 messages and make sure the history starts with a user turn.
  let contents = raw
    .filter(m => m && typeof m.text === 'string' && m.text.trim())
    .slice(-20)
    .map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text.slice(0, 6000) }],
    }));
  const firstUser = contents.findIndex(c => c.role === 'user');
  contents = firstUser >= 0 ? contents.slice(firstUser) : [];
  if (contents.length === 0) {
    return res.status(400).json({ error: 'Пустой запрос' });
  }

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          ...(system ? { system_instruction: { parts: [{ text: system }] } } : {}),
          contents,
          generationConfig: { maxOutputTokens: maxTokens, temperature: 0.7 },
        }),
      }
    );
    const data = await r.json();
    if (!r.ok) {
      return res.status(502).json({ error: data?.error?.message || `Ошибка ИИ (${r.status})` });
    }
    const text = (data.candidates?.[0]?.content?.parts ?? []).map(p => p.text ?? '').join('') || 'Нет ответа';
    return res.status(200).json({ text });
  } catch (e) {
    return res.status(502).json({ error: 'Не удалось связаться с ИИ' });
  }
}
