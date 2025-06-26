"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDetailsFromImage = void 0;
const genai_1 = require("@google/genai");
const fs_1 = __importDefault(require("fs"));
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
        1: Object.assign(Object.assign({}, dailyMealSchema), { description: "Daily diet plan for day 1." }),
        2: Object.assign(Object.assign({}, dailyMealSchema), { description: "Daily diet plan for day 2." }),
        3: Object.assign(Object.assign({}, dailyMealSchema), { description: "Daily diet plan for day 3." }),
        4: Object.assign(Object.assign({}, dailyMealSchema), { description: "Daily diet plan for day 4." }),
        5: Object.assign(Object.assign({}, dailyMealSchema), { description: "Daily diet plan for day 5." }),
        6: Object.assign(Object.assign({}, dailyMealSchema), { description: "Daily diet plan for day 6." }),
        7: Object.assign(Object.assign({}, dailyMealSchema), { description: "Daily diet plan for day 7." }),
    },
    required: ["1", "2", "3", "4", "5", "6", "7"],
    propertyOrdering: ["1", "2", "3", "4", "5", "6", "7"],
    additionalProperties: false,
    description: "A collection of daily diet plans, keyed by day number.",
};
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new genai_1.GoogleGenAI({ apiKey: GEMINI_API_KEY });
const getDetailsFromImage = (config) => __awaiter(void 0, void 0, void 0, function* () {
    const imagesData = [];
    config.map((data) => {
        imagesData.push(fileToGenerativePart(data.imagePath, data.mimeType));
    });
    try {
        const response = yield ai.models.generateContent({
            model: "gemini-2.0-flash",
            config: {
                responseMimeType: "application/json",
                responseSchema: dietPlanSchema,
            },
            contents: (0, genai_1.createUserContent)([
                "Extract the Diet plan from the provided images. There is a possibility that you get multiple images, where some data is in the 1st, some data is in 2nd and soo on. You need to figure out the diet plan for a week from the multiple images. If the image doesn't contain any weekly diet related infomation then throw an error with a message 'diet not found'.",
                ...imagesData,
            ]),
        });
        const dietPlan = response.text;
        if (!dietPlan) {
            return null;
        }
        return JSON.parse(dietPlan);
    }
    catch (error) {
        console.log("GEMINI Error: ", error);
    }
    finally {
        config.map((data) => {
            fs_1.default.unlink(data.imagePath, (err) => {
                if (err) {
                    console.log(`File ${data.imagePath} deleted successfully.`);
                }
            });
        });
    }
});
exports.getDetailsFromImage = getDetailsFromImage;
function fileToGenerativePart(filePath, mimeType) {
    return {
        inlineData: {
            data: Buffer.from(fs_1.default.readFileSync(filePath)).toString("base64"),
            mimeType,
        },
    };
}
