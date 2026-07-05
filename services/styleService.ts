import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not set");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateStyleFromLyrics = async (lyrics: string): Promise<string> => {
  const ai = getClient();
  
  // Truncate lyrics if too long
  const truncatedLyrics = lyrics.length > 2000 ? lyrics.substring(0, 2000) + "..." : lyrics;

  const prompt = `
    You are a master rap music producer. Based on the following lyrics, create a detailed style/vibe description for a music production tool (like Suno).
    
    Lyrics:
    ${truncatedLyrics}
    
    The description MUST follow this template exactly and be rich with details and emojis.
    Keep the total length under 1000 characters.
    
    Template:
    Style: [Detailed Style Name] Flow
    [Vibe Description with Emojis] • [Tempo/Genre Mix] / Designed for [BPM] DJ performance, [Short phrases/loopable drops/etc], [Structure description], [Energy description], [Spiritual/Holy vibe description], Rhythm:
    [BPM]
    [Rhythm details like kick, snare, bass]
    [Percussion details]
    [Sidechain/Pump details]

    Instrumentation:
    [Core instruments like sub bass, leads]
    [Atmospheric elements like pads, arps]
    [Specific instruments with emojis: 🎹 Piano, 🎺 Trumpet, 🥁 Drum Kit, etc.]
    [FX and textures]

    Summary:
    [Final summary of key elements]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Style generation failed.";
  } catch (error) {
    console.error("Error generating style:", error);
    throw error;
  }
};
