const HF_TOKEN = process.env.EXPO_PUBLIC_HF_TOKEN;

export async function sendMessageToAI(userMessage) {
  try {
    const payload = {
      model: "meta-llama/Meta-Llama-3-8B-Instruct",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: String(userMessage) },
      ],
      max_tokens: 300,
    };

    const res = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${HF_TOKEN}`,
        },
        body: JSON.stringify(payload),
      },
    );

    const data = await res.json();

    // 🔥 ini kunci biar tahu error asli
    if (!res.ok) {
      console.log("HF ERROR:", data);
      return "HF Error: " + (data?.error?.message || "Unknown");
    }

    console.log("HF DATA:", data);

    return data.choices[0].message.content;
  } catch (e) {
    console.log("FETCH ERROR:", e);
    return "Network error";
  }
}
