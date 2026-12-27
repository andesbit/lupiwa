// app/api/chat/route.ts
export async function POST(req: Request) {
  const { messages } = await req.json();

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'openrouter/auto', // cambia por el modelo que quieras
      messages: [
        { role: 'system', content: 'Eres un asistente amable. Responde en español.' },
        ...messages,
      ],
    }),
  });

  if (!res.ok) {
    console.error(res.status, await res.text());
    return Response.json({ error: 'Falló el agente' }, { status: 502 });
  }

    const data = await res.json();
  return Response.json({ reply: data.choices[0].message.content });
}