// Translation proxy for Talkfy.
//
// The Gemini API key lives only in this function's environment: the Vercel
// project variable GEMINI_API_KEY, which has no VITE_ prefix and therefore is
// never inlined into the browser bundle. The browser posts here, and this
// function talks to Google.
const MODEL = "gemini-3.5-flash-lite";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const MAX_TEXT_LENGTH = 2000;

function readBody(body) {
  if (body && typeof body === "object") return body;
  if (typeof body === "string" && body.trim() !== "") {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return {};
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not set on this deployment");
    return res.status(500).json({ error: "Translation is not configured" });
  }

  const body = readBody(req.body);
  const text = typeof body.text === "string" ? body.text.trim() : "";
  const targetLanguage =
    typeof body.targetLanguage === "string" ? body.targetLanguage.trim() : "";

  if (text === "") {
    return res.status(400).json({ error: "No text to translate" });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return res
      .status(400)
      .json({ error: `Text is longer than ${MAX_TEXT_LENGTH} characters` });
  }
  if (targetLanguage === "") {
    return res.status(400).json({ error: "No target language given" });
  }

  const prompt = `Translate the following text to ${targetLanguage}. Only return the translated text, nothing else: ${text}`;

  try {
    const upstream = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    const data = await upstream.json().catch(() => null);

    if (upstream.status === 429) {
      return res.status(429).json({ error: "Too many requests" });
    }

    if (!upstream.ok) {
      console.error("Gemini error", upstream.status, JSON.stringify(data));
      return res
        .status(502)
        .json({ error: `Translation service error (${upstream.status})` });
    }

    const parts = data?.candidates?.[0]?.content?.parts;
    const translated = Array.isArray(parts)
      ? parts
          .map((part) => (typeof part.text === "string" ? part.text : ""))
          .join("")
          .trim()
      : "";

    if (translated === "") {
      return res.status(502).json({ error: "No translation result received" });
    }

    return res.status(200).json({ translation: translated });
  } catch (error) {
    console.error("Translation request failed", error);
    return res.status(502).json({ error: "Translation service unreachable" });
  }
}
