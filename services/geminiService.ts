import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedRapResponse, Language } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not set");
  }
  return new GoogleGenAI({ apiKey });
};

// Rough token estimation (approx 4 chars per token for English, ~2 for Hebrew)
export const estimateTokens = (text: string): number => {
  if (!text) return 0;
  const isHebrew = /[\u0590-\u05FF]/.test(text);
  return Math.ceil(text.length / (isHebrew ? 2 : 4));
};

export const generateRapLyrics = async (topic: string, stylePrompt: string, structureId: string, language: Language = 'hebrew'): Promise<GeneratedRapResponse & { tokens: number }> => {
  const ai = getClient();
  
  let structurePrompt = "";
  switch (structureId) {
    case 'extended':
      structurePrompt = `
      1. Title (Creative title).
      2. Intro.
      3. Verse 1.
      4. Chorus (Catchy and powerful).
      5. Verse 2.
      6. Chorus.
      7. Bridge (Emotional or high energy).
      8. Chorus.
      9. Outro.`;
      break;
    case 'freestyle':
      structurePrompt = `
      1. Title (Creative title).
      2. Verse 1.
      3. Verse 2.
      4. Verse 3.
      5. Outro.`;
      break;
    case 'short':
      structurePrompt = `
      1. Title (Creative title).
      2. Verse 1.
      3. Chorus.
      4. Outro.`;
      break;
    case 'standard':
    default:
      structurePrompt = `
      1. Title (Creative title).
      2. Intro.
      3. Verse 1.
      4. Chorus (Catchy and powerful).
      5. Verse 2.
      6. Chorus.
      7. Outro.`;
      break;
  }

  let languageInstruction = '';
  switch (language) {
    case 'english':
      languageInstruction = 'Language: English (MUST be in English).';
      break;
    case 'russian':
      languageInstruction = 'Language: Russian (MUST be in Russian).';
      break;
    case 'hebrew':
    default:
      languageInstruction = 'Language: Hebrew (MUST be in Hebrew).\n    IMPORTANT: All Hebrew text MUST include Nikud (vocalization) for correct pronunciation.';
      break;
  }

  // Updated prompt for Holy Rap Song context
  const prompt = `
    You are a master rap songwriter specializing in "Holy Rap" with deep spiritual meaning.
    
    Task: Create a full, inspiring rap song.
    Topic: ${topic}
    Style/Vibe: ${stylePrompt}
    ${languageInstruction}
    
    Structure:
    ${structurePrompt}
    
    Return the result in JSON format with "title" and "blocks" fields.
    "blocks" should be an array of objects, each with "type" (intro, verse, chorus, bridge, outro) and "content" (the lyrics).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            blocks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: ["intro", "verse", "chorus", "bridge", "outro"] },
                  content: { type: Type.STRING }
                },
                required: ["type", "content"]
              }
            }
          },
          required: ["title", "blocks"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No text returned from Gemini");
    
    const parsed = JSON.parse(text) as GeneratedRapResponse;
    const tokens = (response.usageMetadata?.totalTokenCount) || (estimateTokens(text) + estimateTokens(prompt));
    
    return { ...parsed, tokens };
  } catch (error) {
    console.error("Error generating lyrics:", error);
    throw error;
  }
};

export const generateCustomStyle = async (baseStyle: string, instruments: string[]): Promise<string> => {
  const ai = getClient();
  const prompt = `
    Generate a detailed musical style description for a rap song.
    Base Style: ${baseStyle}
    Instruments to include: ${instruments.join(", ")}
    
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

    Instrumentation:
    [Final summary of key elements]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text?.slice(0, 1000) || baseStyle;
  } catch (error) {
    console.error("Error generating custom style:", error);
    return baseStyle;
  }
};

export const generateAlbumCover = async (topic: string, personaName: string): Promise<{ url: string, tokens: number }> => {
  const ai = getClient();
  
  const prompt = `
    A high-quality artistic album cover for a Jewish Rap song.
    Theme: ${topic}.
    Style: ${personaName} aesthetic.
    Vibe: Holy, spiritual, mystical, yet urban and gritty.
    Colors: Gold, Blue, Black, Fire.
    Elements: Hebrew letters abstractly, urban Jerusalem streets, or mystical skies.
    IMPORTANT: Do NOT include any text, letters, or words in the image. Purely visual art.
    High resolution, 4k.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
      config: {
        systemInstruction: "You are a pure image generation model. You MUST ONLY output the image data. DO NOT output any text, descriptions, or conversational filler. If you cannot generate the image, return an empty response, but NEVER return text."
      }
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0 && candidates[0].content && candidates[0].content.parts) {
        const parts = candidates[0].content.parts;
        let responseText = "";
        for (const part of parts) {
            if (part.inlineData && part.inlineData.data) {
                const tokens = (response.usageMetadata?.totalTokenCount) || 1000;
                return { 
                  url: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
                  tokens
                };
            }
            if (part.text) {
                responseText += part.text;
            }
        }
        if (responseText) {
            console.warn("Gemini returned text instead of image:", responseText);
            throw new Error(`Gemini returned text instead of image: ${responseText}`);
        }
    }
    
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating album art:", error);
    throw error;
  }
};

export const generateHollyHypeLyrics = async (
  topic: string, 
  vibe: string, 
  length: string, 
  depth: string, 
  style: string, 
  autoNikud: boolean
): Promise<string> => {
  const ai = getClient();
  
  const lengthPrompt = length === 'קצר' ? 'Short (about 8-12 lines)' : length === 'ארוך' ? 'Long (about 24-30 lines)' : 'Medium (about 16-20 lines)';
  const nikudPrompt = autoNikud ? 'MUST INCLUDE FULL HEBREW NIKUD (vocalization) on every word.' : 'Do NOT include Nikud. Just standard Hebrew letters.';

  const prompt = `
    You are a modern shaman, conscious guide, and master songwriter for the "HollyHype" studio.
    HollyHype connects professional concepts with spiritual awareness, deep focus, and natural highs.
    
    Task: Write a poetic, rhythmic, and deeply inspiring piece.
    Topic: ${topic}
    Vibe: ${vibe}
    Depth: ${depth}
    Style: ${style}
    Length: ${lengthPrompt}
    
    Instructions:
    - Write entirely in Hebrew.
    - ${nikudPrompt}
    - Blend the topic creatively with elements of breath, consciousness, nature, and flow.
    - Structure it with clear line breaks. Add subtle structural headers like [נשימה ראשונה], [המסע], [הארה] etc. if appropriate for the length.
    - Return ONLY the text of the poem/lyrics. No conversational filler.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || '';
  } catch (error) {
    console.error("Error generating HollyHype lyrics:", error);
    throw error;
  }
};

export const applyNikud = async (text: string): Promise<string> => {
  const ai = getClient();
  
  const prompt = `
    Add proper and complete Hebrew Nikud (vocalization) to the following text.
    Return ONLY the exact same text with Nikud added. Do not add any conversational text or change the words.
    
    Text:
    ${text}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || text;
  } catch (error) {
    console.error("Error applying nikud:", error);
    throw error;
  }
};

export const analyzeHollyHypeLyrics = async (text: string): Promise<string> => {
  const ai = getClient();
  
  const prompt = `
    Analyze the following conscious/HollyHype poem. 
    Explain its deep spiritual meaning, the connection to professional concepts, and how it guides the listener's consciousness.
    Keep it brief, around 3-4 sentences in Hebrew.

    Text:
    ${text}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || 'לא הצלחנו לנתח את הטקסט.';
  } catch (error) {
    console.error("Error analyzing lyrics:", error);
    throw error;
  }
};

export const suggestRhymes = async (text: string): Promise<string> => {
  const ai = getClient();
  
  const prompt = `
    Read the following text. Identify the last word of the most recent line, or the most prominent end-rhyme scheme.
    Suggest 5-10 highly creative, rhythmic Hebrew rhymes that could follow it.
    Return just a short, inspiring list of rhyming words separated by commas, along with a tiny 1-sentence tip on how to use them.
    Keep it very brief and directly useful for a songwriter.
    
    Text:
    ${text.slice(-200)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "לא נמצאו חרוזים.";
  } catch (error) {
    console.error("Error suggesting rhymes:", error);
    throw error;
  }
};
