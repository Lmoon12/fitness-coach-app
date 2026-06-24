import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { message, sessionId } = await req.json();

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  let res: Response;
  try {
    res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chatInput: message, sessionId }),
    });
  } catch {
    return NextResponse.json({ error: "Could not reach n8n" }, { status: 502 });
  }

  if (!res.ok) {
    return NextResponse.json({ error: `n8n returned ${res.status}` }, { status: 502 });
  }

  const data = await res.json();
  const output = Array.isArray(data)
    ? data[0]?.output ?? data[0]?.text ?? JSON.stringify(data[0])
    : data.output ?? data.text ?? JSON.stringify(data);

  return NextResponse.json({ output });
}
