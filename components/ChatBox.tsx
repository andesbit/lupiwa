// components/Chatbox.tsx
'use client';
import { useState, FormEvent } from 'react';

type Msg = { role: 'user' | 'assistant'; content: string };

export default function Chatbox() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (!text.trim() || loading) return;
    const next: Msg[] = [...messages, { role: 'user', content: text.trim() }];
    setMessages(next);
    setText('');
    setLoading(true);
    let reply = 'No pude conectar con el agente.';
    try {
      const res = await fetch('/api/chat', {        
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      if (res.ok) reply = (await res.json()).reply;
    } catch {}
    setMessages([...next, { role: 'assistant', content: reply }]);
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 360, border: '1px solid #888', borderRadius: 12, padding: 12 }}>
      <div style={{ height: 320, overflowY: 'auto' }}>
        {messages.map((m, i) => (
          <p key={i} style={{ textAlign: m.role === 'user' ? 'right' : 'left', whiteSpace: 'pre-wrap' }}>
            {m.content}
          </p>
        ))}
        {loading && <p>Escribiendo…</p>}
      </div>
      <form onSubmit={enviar} style={{ display: 'flex', gap: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe un mensaje"
          aria-label="Mensaje"
          style={{ flex: 1, minWidth: 0 }}
        />
        <button disabled={loading}>Enviar</button>
      </form>
    </div>
  );
}