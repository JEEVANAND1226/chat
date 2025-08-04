
// app/api/nvd/route.ts

export async function POST(req: Request) {
  const body = await req.json();
  const prompt = body.prompt;
  const apiKey = process.env.NVD_API_KEY;

  try {
    const nvdRes = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "nvidia/llama-3.3-nemotron-super-49b-v1.5",
          messages: [
            { role: "system", content: "/think" },
            { role: "user", content: prompt }
          ],
          temperature: 0.6,
          top_p: 0.95,
          max_tokens: 65536,
          frequency_penalty: 0,
          presence_penalty: 0,
          stream: false // streaming not supported in this API route
        }),
      }
    );
    const data = await nvdRes.json();
    console.log("NVIDIA NIM API raw response:", data);

    if (!nvdRes.ok) {
      return new Response(JSON.stringify({ error: data.error?.message || "NVIDIA NIM API error" }), { status: nvdRes.status });
    }

    const botReply = data?.choices?.[0]?.message?.content || "No response from NVIDIA NIM.";
    return new Response(JSON.stringify({ text: botReply }), { status: 200 });
  } catch (err) {
    console.error("NVIDIA NIM API error:", err);
    return new Response(JSON.stringify({ error: "NVIDIA NIM API failed" }), { status: 500 });
  }
}