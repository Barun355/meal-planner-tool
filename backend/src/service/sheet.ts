import { DietPlan, MealTimeType } from "../types";
import { auth, sheets } from "../utils/google";


export const getDetailsFromSheet = async (sheetId: string, range: string = "Diet!A1:H21"): Promise<DietPlan> => {
    
    try {
        const mapMealTimeToIndex = {
            0 : "early-morning",
            2 : "breakfast",
            4 : "mid-meal",
            6 : "lunch",
            8 : "evening-snacks",
            10 : "dinner",
            12 : "post-dinner"
        };
        
        const dietPlan = {
            "1": {
                "early-morning": { diet: "", note: "" },
                "breakfast": { diet: "", note: "" },
                "mid-meal": { diet: "", note: "" },
                "lunch": { diet: "", note: "" },
                "evening-snacks": { diet: "", note: "" },
                "dinner": { diet: "", note: "" },
                "post-dinner": { diet: "", note: "" }
            },
            "2": {
                "early-morning": { diet: "", note: "" },
                "breakfast": { diet: "", note: "" },
                "mid-meal": { diet: "", note: "" },
                "lunch": { diet: "", note: "" },
                "evening-snacks": { diet: "", note: "" },
                "dinner": { diet: "", note: "" },
                "post-dinner": { diet: "", note: "" }
            },
            "3": {
                "early-morning": { diet: "", note: "" },
                "breakfast": { diet: "", note: "" },
                "mid-meal": { diet: "", note: "" },
                "lunch": { diet: "", note: "" },
                "evening-snacks": { diet: "", note: "" },
                "dinner": { diet: "", note: "" },
                "post-dinner": { diet: "", note: "" }
            },
            "4": {
                "early-morning": { diet: "", note: "" },
                "breakfast": { diet: "", note: "" },
                "mid-meal": { diet: "", note: "" },
                "lunch": { diet: "", note: "" },
                "evening-snacks": { diet: "", note: "" },
                "dinner": { diet: "", note: "" },
                "post-dinner": { diet: "", note: "" }
            },
            "5": {
                "early-morning": { diet: "", note: "" },
                "breakfast": { diet: "", note: "" },
                "mid-meal": { diet: "", note: "" },
                "lunch": { diet: "", note: "" },
                "evening-snacks": { diet: "", note: "" },
                "dinner": { diet: "", note: "" },
                "post-dinner": { diet: "", note: "" }
            },
            "6": {
                "early-morning": { diet: "", note: "" },
                "breakfast": { diet: "", note: "" },
                "mid-meal": { diet: "", note: "" },
                "lunch": { diet: "", note: "" },
                "evening-snacks": { diet: "", note: "" },
                "dinner": { diet: "", note: "" },
                "post-dinner": { diet: "", note: "" }
            },
            "7": {
                "early-morning": { diet: "", note: "" },
                "breakfast": { diet: "", note: "" },
                "mid-meal": { diet: "", note: "" },
                "lunch": { diet: "", note: "" },
                "evening-snacks": { diet: "", note: "" },
                "dinner": { diet: "", note: "" },
                "post-dinner": { diet: "", note: "" }
            }
        }

        const rows = await sheets.spreadsheets.values.get({
            auth,
            spreadsheetId: sheetId,
            range
        })

        if (!rows.data.values || rows.data.values.length === 0) {
            throw new Error("No data found in the specified range.");
        }
        const data = rows.data.values.slice(1);

        data.forEach((row, index: any) => {
            console.log(index, row)
            if (index % 2 === 0) {
                // This is the diet row
                const mealTime: MealTimeType = (mapMealTimeToIndex as any)[index]
            
                dietPlan[1][mealTime].diet = row[1] || "";
                dietPlan[2][mealTime].diet = row[2] || "";
                dietPlan[3][mealTime].diet = row[3] || "";
                dietPlan[4][mealTime].diet = row[4] || "";
                dietPlan[5][mealTime].diet = row[5] || "";
                dietPlan[6][mealTime].diet = row[6] || "";
                dietPlan[7][mealTime].diet = row[7] || "";

            } else {
                // This is the note row
                const mealTime: MealTimeType = (mapMealTimeToIndex as any)[index - 1]

                dietPlan[1][mealTime].note = row[1] || "";
                dietPlan[2][mealTime].note = row[2] || "";
                dietPlan[3][mealTime].note = row[3] || "";
                dietPlan[4][mealTime].note = row[4] || "";
                dietPlan[5][mealTime].note = row[5] || "";
                dietPlan[6][mealTime].note = row[6] || "";
                dietPlan[7][mealTime].note = row[7] || "";
            }  
        })

        return dietPlan;
    } catch (error) {
        console.error(error);   
        throw new Error("Failed to fetch data from Google Sheets");
    }


}