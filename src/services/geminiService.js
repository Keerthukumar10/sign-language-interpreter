import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function interpretSignLanguage(videoFile) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  // Convert video file to base64
  const base64Video = await fileToBase64(videoFile);
  const mimeType = videoFile.type; // e.g., "video/mp4"

  const prompt = `You are an expert sign language interpreter.
Analyze this video carefully and:
1. Identify all sign language gestures being performed
2. Translate them into clear, natural English text
3. If multiple sentences are signed, present them in order
4. If you are unsure about a sign, indicate it with [unclear]
5. State which sign language variant you think it is (ASL, BSL, etc.) if identifiable

Provide the interpreted text in this format:
**Interpreted Text:** [your translation here]
**Sign Language Variant:** [ASL/BSL/Other/Unknown]
**Confidence:** [High/Medium/Low]
**Notes:** [any additional observations]`;

  const result = await model.generateContent([
    {
      inlineData: {
        mimeType: mimeType,
        data: base64Video,
      },
    },
    prompt,
  ]);

  const response = await result.response;
  return response.text();
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // Remove the data:video/mp4;base64, prefix
      const base64 = reader.result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = reject;
  });
}