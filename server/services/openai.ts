import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateScript(topic: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a professional video script writer. Create engaging, concise video scripts that are 150-200 words long. The scripts should be clear, compelling, and suitable for a 2-3 minute video. Format the script with natural breaks for narration.`,
        },
        {
          role: "user",
          content: `Write a compelling video script about: ${topic}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const script = response.choices[0]?.message?.content?.trim();
    if (!script) {
      throw new Error("Failed to generate script");
    }

    return script;
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("Failed to generate script with AI");
  }
}
