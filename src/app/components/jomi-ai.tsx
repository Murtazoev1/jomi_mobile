import { useState, useRef, useEffect } from 'react';
import { Send, X } from 'lucide-react';
import { getApiKey } from '../data/db';

interface AiMessage { id: string; role: 'user'|'assistant'; text: string; }

// Default fallback key - admin can override via admin panel
// Using gemini - works without any setup for students/teachers
const DEFAULT_MODEL_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent';

const SYSTEM_PROMPT = 'Ты JOMI AI — умный помощник для школьников 8 класса. Объясняй темы понятно, кратко и дружелюбно. Отвечай на языке вопроса (русский или таджикский). Для математики, физики и других предметов давай пошаговые объяснения с примерами. Если спрашивают про таджикские предметы — отвечай на таджикском.';

async function askAI(messages: AiMessage[], apiKey: string): Promise<string> {
  if (!apiKey) throw new Error('API ключ не установлен. Попросите администратора добавить ключ.');

  // OpenAI-compatible (FreeLLMAPI etc)
  if (apiKey.startsWith('sk-') || apiKey.startsWith('fllm-') || apiKey.startsWith('fre-')) {
    const res = await fetch('https://api.freellmapi.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'auto',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages.map(m => ({ role: m.role, content: m.text }))],
        max_tokens: 1500, temperature: 0.7,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
    return data.choices?.[0]?.message?.content ?? 'Нет ответа';
  }

  // Google Gemini
  const res = await fetch(`${DEFAULT_MODEL_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
      generationConfig: { maxOutputTokens: 1500, temperature: 0.7 },
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? 'Нет ответа';
}

function BubbleCircles({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="207 169 665 640" xmlns="http://www.w3.org/2000/svg">
      <circle cx="529" cy="341" r="171" fill="var(--jomi-c1)"/>
      <circle cx="377" cy="496" r="170" fill="var(--jomi-c2)"/>
      <circle cx="527" cy="637" r="171" fill="var(--jomi-c3)"/>
      <circle cx="700" cy="497" r="171" fill="var(--jomi-c4)"/>
    </svg>
  );
}

export function JomiAI() {
  const [messages, setMessages] = useState<AiMessage[]>([
    { id: 'welcome', role: 'assistant', text: 'Привет! Я JOMI AI 🤖\nЗадай мне любой вопрос по школьным предметам — объясню понятно!' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    setError('');

    const apiKey = getApiKey();
    if (!apiKey) {
      setError('API ключ не установлен. Обратитесь к администратору.');
      return;
    }

    const userMsg: AiMessage = { id: `u-${Date.now()}`, role: 'user', text: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    try {
      const reply = await askAI(newMessages, apiKey);
      setMessages(prev => [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: reply }]);
    } catch (err: any) {
      setError(err.message ?? 'Ошибка соединения');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh', background:'var(--jomi-page-bg)' }}>
      {/* Header */}
      <div style={{ padding:'14px 20px', background:'linear-gradient(135deg,var(--jomi-header-from),var(--jomi-header-to))', display:'flex', alignItems:'center', gap:12 }}>
        <BubbleCircles size={36}/>
        <div style={{ flex:1 }}>
          <div style={{ color:'white', fontFamily:'Scripter, cursive', fontSize:20, letterSpacing:1 }}>JOMI AI</div>
          <div style={{ color:'rgba(255,255,255,0.7)', fontSize:11 }}>Твой умный помощник</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:'auto', padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
        {messages.map(msg => {
          const isUser = msg.role === 'user';
          return (
            <div key={msg.id} style={{ display:'flex', justifyContent:isUser?'flex-end':'flex-start', gap:8 }}>
              {!isUser && <div style={{ flexShrink:0, marginTop:2 }}><BubbleCircles size={30}/></div>}
              <div style={{
                maxWidth:'78%', padding:'12px 16px',
                borderRadius:isUser?'18px 18px 4px 18px':'18px 18px 18px 4px',
                background:isUser?'linear-gradient(135deg,var(--jomi-primary),var(--jomi-primary-light))':'white',
                color:isUser?'white':'#1a1a2e', fontSize:14, lineHeight:1.6,
                boxShadow:'0 2px 8px rgba(0,0,0,0.08)', whiteSpace:'pre-wrap',
              }}>{msg.text}</div>
            </div>
          );
        })}

        {loading && (
          <div style={{ display:'flex', gap:8 }}>
            <div style={{ flexShrink:0 }}><BubbleCircles size={30}/></div>
            <div style={{ background:'white', borderRadius:'18px 18px 18px 4px', padding:'14px 18px', boxShadow:'0 2px 8px rgba(0,0,0,0.08)' }}>
              <div style={{ display:'flex', gap:4 }}>
                {[0,1,2].map(i=><div key={i} style={{ width:8,height:8,borderRadius:'50%',background:'var(--jomi-primary)',animation:`bounce 1.2s ${i*0.2}s infinite` }}/>)}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div style={{ display:'flex', justifyContent:'center' }}>
            <div style={{ background:'#fff0f0', border:'1px solid #fed7d7', color:'#e53e3e', padding:'10px 16px', borderRadius:12, fontSize:13, display:'flex', alignItems:'center', gap:6 }}>
              <X size={14}/> {error}
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {/* Input */}
      <form onSubmit={handleSend} style={{ padding:'12px 16px', background:'white', borderTop:'1px solid var(--jomi-card-border)', display:'flex', gap:10, alignItems:'center' }}>
        <input value={input} onChange={e=>setInput(e.target.value)} disabled={loading}
          placeholder="Задай вопрос по любому предмету..."
          style={{ flex:1, padding:'12px 16px', borderRadius:24, border:'2px solid var(--jomi-card-border)', outline:'none', fontSize:14, background:'var(--jomi-page-bg)', transition:'border-color 0.2s' }}
          onFocus={e=>e.target.style.borderColor='var(--jomi-primary)'}
          onBlur={e=>e.target.style.borderColor='var(--jomi-card-border)'}
        />
        <button type="submit" disabled={!input.trim()||loading} style={{
          width:44, height:44, borderRadius:'50%', border:'none',
          background:input.trim()&&!loading?'linear-gradient(135deg,var(--jomi-primary),var(--jomi-primary-light))':'#e0e7ff',
          display:'flex', alignItems:'center', justifyContent:'center',
          cursor:input.trim()&&!loading?'pointer':'default', transition:'all 0.2s',
        }}>
          <Send size={16} color={input.trim()&&!loading?'white':'#94a3b8'}/>
        </button>
      </form>
      <style>{`@keyframes bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-6px)}}`}</style>
    </div>
  );
}
