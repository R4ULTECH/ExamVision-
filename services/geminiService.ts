import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Question, StudentAnswer } from '../types';

// We use the environment variable for the API key
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const answerSchema: Schema = {
  type: Type.ARRAY,
  description: "List of detected answers for each question found in the image.",
  items: {
    type: Type.OBJECT,
    properties: {
      questionNumber: {
        type: Type.INTEGER,
        description: "The number of the question on the sheet.",
      },
      selectedOption: {
        type: Type.STRING,
        description: "The option marked by the student (A, B, C, D, or E). Return 'null' string if ambiguous or empty.",
        nullable: true,
      },
    },
    required: ["questionNumber", "selectedOption"],
  },
};

export const analyzeAnswerSheet = async (
  base64Image: string,
  examQuestions: Question[]
): Promise<StudentAnswer[]> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      You are an Optical Mark Recognition (OMR) expert.
      Analyze the provided image of an exam answer sheet.
      
      There are exactly ${examQuestions.length} questions in this exam.
      Locate the rows/numbers corresponding to questions 1 through ${examQuestions.length}.
      Identify which bubble (A, B, C, D, or E) is filled in for each question.
      
      If a question has multiple marks or is too ambiguous, treat it as null/invalid.
      If a question is left blank, treat it as null.
      
      Return ONLY the JSON data matching the schema.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: answerSchema,
        temperature: 0.1, // Low temperature for deterministic analysis
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const rawData = JSON.parse(text) as Array<{ questionNumber: number; selectedOption: string | null }>;

    // Map AI results to our internal structure and grade them
    const results: StudentAnswer[] = examQuestions.map((q) => {
      const detected = rawData.find((r) => r.questionNumber === q.id);
      const markedOption = detected?.selectedOption?.toUpperCase() || null;
      
      // Clean up inputs (e.g. if AI returns "A" or "Option A")
      const cleanedOption = markedOption ? markedOption.replace(/[^A-E]/g, '') : null;
      const finalOption = cleanedOption && cleanedOption.length === 1 ? cleanedOption : null;

      return {
        questionId: q.id,
        markedOption: finalOption,
        isCorrect: finalOption === q.correctOption,
      };
    });

    return results;

  } catch (error) {
    console.error("Error analyzing answer sheet:", error);
    throw error;
  }
};
