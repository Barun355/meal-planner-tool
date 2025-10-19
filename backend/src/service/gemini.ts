import { GoogleGenAI, createUserContent } from "@google/genai";
import fs from "fs";

type ConfigType = {
  imagePath: string;
  mimeType: string;
};

type ImageDataType = {
  inlineData: {
    data: string;
    mimeType: any;
  };
};

const dailyMealSchema = {
  type: "object",
  properties: {
    "early-morning": {
      type: "object",
      properties: {
        diet: {
          type: "string",
          description: "The recommended diet for early morning.",
        },
        note: {
          type: "string",
          description: "Any additional notes for early morning diet.",
        },
      },
      required: ["diet", "note"],
    },
    breakfast: {
      type: "object",
      properties: {
        diet: {
          type: "string",
          description: "The recommended diet for breakfast.",
        },
        note: {
          type: "string",
          description: "Any additional notes for breakfast diet.",
        },
      },
      required: ["diet", "note"],
    },
    "mid-meal": {
      type: "object",
      properties: {
        diet: {
          type: "string",
          description: "The recommended diet for mid-meal.",
        },
        note: {
          type: "string",
          description: "Any additional notes for mid-meal diet.",
        },
      },
      required: ["diet", "note"],
    },
    lunch: {
      type: "object",
      properties: {
        diet: {
          type: "string",
          description: "The recommended diet for lunch.",
        },
        note: {
          type: "string",
          description: "Any additional notes for lunch diet.",
        },
      },
      required: ["diet", "note"],
    },
    "evening-snacks": {
      type: "object",
      properties: {
        diet: {
          type: "string",
          description: "The recommended diet for evening snacks.",
        },
        note: {
          type: "string",
          description: "Any additional notes for evening snacks diet.",
        },
      },
      required: ["diet", "note"],
    },
    dinner: {
      type: "object",
      properties: {
        diet: {
          type: "string",
          description: "The recommended diet for dinner.",
        },
        note: {
          type: "string",
          description: "Any additional notes for dinner diet.",
        },
      },
      required: ["diet", "note"],
    },
    "post-dinner": {
      type: "object",
      properties: {
        diet: {
          type: "string",
          description: "The recommended diet for post-dinner.",
        },
        note: {
          type: "string",
          description: "Any additional notes for post-dinner diet.",
        },
      },
      required: ["diet", "note"],
    },
  },
  required: [
    "early-morning",
    "breakfast",
    "mid-meal",
    "lunch",
    "evening-snacks",
    "dinner",
    "post-dinner",
  ],
  propertyOrdering: [
    "early-morning",
    "breakfast",
    "mid-meal",
    "lunch",
    "evening-snacks",
    "dinner",
    "post-dinner",
  ],
  additionalProperties: false,
  description: "Structure for a single day's meal plan.",
};

const dietPlanSchema = {
  type: "object",
  properties: {
    1: { ...dailyMealSchema, description: "Daily diet plan for day 1." },
    2: { ...dailyMealSchema, description: "Daily diet plan for day 2." },
    3: { ...dailyMealSchema, description: "Daily diet plan for day 3." },
    4: { ...dailyMealSchema, description: "Daily diet plan for day 4." },
    5: { ...dailyMealSchema, description: "Daily diet plan for day 5." },
    6: { ...dailyMealSchema, description: "Daily diet plan for day 6." },
    7: { ...dailyMealSchema, description: "Daily diet plan for day 7." },
  },
  required: ["1", "2", "3", "4", "5", "6", "7"],
  propertyOrdering: ["1", "2", "3", "4", "5", "6", "7"],
  additionalProperties: false,
  description: "A collection of daily diet plans, keyed by day number.",
};

const GEMINI_API_KEY = process.env.GEMINI_API_KEY as string;

if (!GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const getDetailsFromImage = async (config: ConfigType[]) => {
  const imagesData: ImageDataType[] = [];

  config.map((data) => {
    imagesData.push(fileToGenerativePart(data.imagePath, data.mimeType));
  });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      config: {
        responseMimeType: "application/json",
        responseSchema: dietPlanSchema,
      },
      contents: createUserContent([
        `Extract the Diet plan from the provided images. There is a possibility that you get multiple images, where some data is in the 1st, some data is in 2nd and soo on. You need to figure out the diet plan for a week from the multiple images. If the image doesn't contain any weekly diet related infomation then throw an error with a message 'diet not found'.
        You should not do the following:
        - Do not make any spelling mistakes.
        - Do not add any additional information to the diet plan.
        - Do not change the format of the diet plan.
        - Do not change the structure of the diet plan.

        You should do the following:
        - Copy word to word from the images.
        - Check atleast 3-4 time the content of the images for any missing information, words, or any other details before finalizing the diet plan schema object.
        `,
        ...imagesData,
      ]),
    });

    const dietPlan = response.text;

    if (!dietPlan) {
      return null;
    }

    return JSON.parse(dietPlan);
  } catch (error) {
    console.log("GEMINI Error: ", error);
  } finally {
    config.map((data) => {
      fs.unlink(data.imagePath, (err) => {
        if (err) {
          console.log(`File ${data.imagePath} deleted successfully.`);
        }
      });
    });
  }
};

function fileToGenerativePart(filePath: string, mimeType: string) {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(filePath)).toString("base64"),
      mimeType,
    },
  };
}


export const verifyMealPlanWithAI = async (
  mealPlan: DietPlan,
  checklist: CheckList[]
): Promise<CheckList[]> => {
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const verificationPromises = checklist.map(async (item) => {
    const prompt = `
      You are an expert dietitian's assistant. Your task is to verify if a given meal plan strictly adheres to a specific rule.
      Analyze the meal plan provided below and then evaluate the rule.

      **Meal Plan (JSON format):**
      \`\`\`json
      ${JSON.stringify(mealPlan, null, 2)}
      \`\`\`

      **Rule to Verify:**
      "${item.label}"

      **Instructions:**
      - If the meal plan fully complies with the rule, respond with only the word "YES".
      - If the meal plan does not comply with the rule, respond with "NO" followed by a hyphen and a brief, single-line explanation of the violation.
      - Example of a failed response: "NO - The breakfast on Day 3 contains gluten."

      Your response must start with either "YES" or "NO -". Do not add any other text.
    `;

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().trim();

      if (text.startsWith("YES")) {
        return {
          ...item,
          done: true,
          error: null,
        };
      } else if (text.startsWith("NO -")) {
        return {
          ...item,
          done: false,
          error: text.substring(4).trim(), // Extract the reason after "NO - "
        };
      } else {
        // Handle cases where the AI response is not in the expected format
        return {
          ...item,
          done: false,
          error: "AI verification returned an unexpected format.",
        };
      }
    } catch (error) {
      console.error(`AI verification failed for rule: "${item.label}"`, error);
      return {
        ...item,
        done: false,
        error: "An error occurred during AI verification.",
      };
    }
  });

  // Wait for all the verification checks to complete
  const updatedChecklist = await Promise.all(verificationPromises);

  return updatedChecklist;
};