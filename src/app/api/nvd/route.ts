import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const apiKey = process.env.NVD_API_KEY;
  const body = await req.json();

  const nvdRes = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      ...body,
      stream: true,  // Keep streaming enabled
    }),
  });

  const { readable, writable } = new TransformStream();
  nvdRes.body?.pipeTo(writable);  // Pipe stream to client

  return new Response(readable, {
    headers: { "Content-Type": "text/event-stream" },
  });
}
