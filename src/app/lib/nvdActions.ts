
// app/actions/nvdActions.ts


export async function fetchNVDStream(
  prompt: string,
  onData: (token: string) => void,
  onComplete: () => void,
  onError: (error: string) => void
) {
  try {
    const response = await fetch("/api/nvd", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "nvidia/llama-3.3-nemotron-super-49b-v1.5",
        messages: [
          { role: "system", content: "/think" },
          { role: "user", content: prompt },
        ],
        temperature: 0.6,
        top_p: 0.95,
        max_tokens: 65536,
        frequency_penalty: 0,
        presence_penalty: 0,
      }),
    });

    if (!response.body) {
      onError("No response body from NVD API");
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");

    let done = false;
    while (!done) {
      const { value, done: readerDone } = await reader.read();
      if (value) {
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter(line => line.trim() !== "");

        for (const line of lines) {
          if (line.startsWith("data:")) {
            const jsonStr = line.replace("data:", "").trim();
            if (jsonStr === "[DONE]") continue;

            const json = JSON.parse(jsonStr);
            const token = json?.choices?.[0]?.delta?.content;
            if (token) {
              onData(token);
            }
          }
        }
      }
      done = readerDone;
    }

    onComplete();
  } catch (err) {
    console.error("Streaming Error:", err);
    onError("Failed to stream from NVIDIA NIM.");
  }
}
