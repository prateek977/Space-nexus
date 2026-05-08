const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;
const HF_MODEL = import.meta.env.VITE_HF_MODEL || 'mistralai/Mistral-7B-Instruct-v0.2';

export async function askAI(message) {
  if (!HF_TOKEN || HF_TOKEN === 'your_huggingface_token_here') {
    throw new Error('HuggingFace token not configured. Set VITE_HF_TOKEN in your environment.');
  }

  try {
    const response = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      {
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          model: HF_MODEL, // Using environment variable or Mistral fallback
          messages: [
            {
              role: "system",
              content: "You are a professional space and astronomy AI assistant. Answer the user concisely and accurately.",
            },
            {
              role: "user",
              content: message,
            },
          ],
          max_tokens: 500,
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errText}`);
    }

    const result = await response.json();
    if (result.choices && result.choices.length > 0) {
      return result.choices[0].message.content;
    }
    
    throw new Error('No valid response from model');
  } catch (error) {
    console.error("AI Error:", error);
    throw new Error(error.message);
  }
}
