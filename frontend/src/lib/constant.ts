import type { MealTemplateType } from "@/types/meal"

export const BACKEND_BASE_ROUTE = import.meta.env.VITE_BACKEND_BASE_ROUTE
export const ROUTE_MEAL_PLAN = 'meal'
export const ROUTE_CLIENT = 'client'
export const ROUTE_TEAM = 'team'
export const ROUTE_USER = 'user'
export const FEATURE_FLAG = 'feature-flag'


export const Role = {
    CLIENT: "client",
    TEAM: "team",
    ADMIN: "admin"
}

export const templateList: MealTemplateType[] = [
  {
    id: "mt-001",
    name: "Balanced Weekly Diet template",
    category: "General Wellness",
    targetAudience: "Office Workers",
    dietaryRestrictionCompatibility: "Vegetarian",
    remarks:
      "Focuses on balanced macros and micronutrients for a sedentary lifestyle.",
    standardPortionSize: "Medium",
    commonInstruction:
      "Drink at least 8 glasses of water daily. Avoid sugary drinks.",
    duration: {
      start: new Date("2025-09-01T00:00:00.000Z"),
      end: new Date("2025-09-07T23:59:59.000Z"),
      type: "weekly",
    },
    meals: {
      Monday: {
        Breakfast: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Tuesday: {
        Breakfast: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Wednesday: {
        Breakfast: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Thursday: {
        Breakfast: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Friday: {
        Breakfast: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Saturday: {
        Breakfast: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Sunday: {
        Breakfast: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
    },
    mealTimes: [
      { name: "Breakfast", time: "08:00" },
      { name: "Lunch", time: "13:00" },
      { name: "Dinner", time: "19:30" },
    ],
  },
  {
    id: "mt-002",
    name: "High-Protein Daily Plan template",
    category: "Muscle Gain",
    targetAudience: "Athletes",
    dietaryRestrictionCompatibility: "Gluten-Free",
    remarks: "Designed to maximize muscle protein synthesis and recovery.",
    standardPortionSize: "Large",
    commonInstruction: "Consume a protein shake post-workout for best results.",
    duration: {
      start: new Date("2025-09-01T00:00:00.000Z"),
      end: new Date("2025-09-01T23:59:59.000Z"),
      type: "daily",
    },
    meals: {
      Monday: {
        Breakfast: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Tuesday: {
        Breakfast: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Wednesday: {
        Breakfast: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Thursday: {
        Breakfast: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Friday: {
        Breakfast: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Saturday: {
        Breakfast: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Greek Yogurt with Honey",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
      Sunday: {
        Breakfast: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Lunch: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
        Dinner: {
          diet: "Oatmeal with Berries",
          note: "note",
          quantity: "",
          timestamp: "timestamp",
        },
      },
    },
    mealTimes: [
      { name: "Breakfast", time: "08:00" },
      { name: "Lunch", time: "13:00" },
      { name: "Dinner", time: "19:30" },
    ],
  },
  {
    "id": "mt-003",
    "name": "Keto Fat Loss Plan",
    "category": "specific-condition",
    "targetAudience": "Individuals seeking rapid weight loss",
    "dietaryRestrictionCompatibility": "Dairy-Free Option Available",
    "remarks": "Very low-carb, high-fat for metabolic ketosis. Monitor electrolyte intake.",
    "standardPortionSize": "Varies by Macro Ratio",
    "commonInstruction": "Prioritize healthy fats and leafy greens. Limit net carbs to under 20g daily. Consult a doctor before starting a ketogenic diet.",
    "duration": {
      "start": new Date("2025-10-01T00:00:00.000Z"),
      "end": new Date("2025-10-28T23:59:59.000Z"),
      "type": "custom"
    },
    "meals": {
      "Monday": {
        "Breakfast": {
          "diet": "Scrambled Eggs with Spinach and Avocado",
          "note": "Cook eggs in butter or coconut oil.",
          "quantity": "3 eggs, 1/4 avocado",
          "timestamp": ""
        },
        "Lunch": {
          "diet": "Tuna Salad (mayo-based) in Lettuce Wraps",
          "note": "Use full-fat mayonnaise; no bread.",
          "quantity": "1 can tuna",
          "timestamp": ""
        },
        "Dinner": {
          "diet": "Grilled Salmon with Asparagus and Olive Oil",
          "note": "Season simply with salt and pepper.",
          "quantity": "6oz salmon",
          "timestamp": ""
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "08:30" },
      { "name": "Lunch", "time": "12:30" },
      { "name": "Snack", "time": "16:00" },
      { "name": "Dinner", "time": "19:00" }
    ]
  },
  {
    "id": "mt-004",
    "name": "Mediterranean Heart Health Weekly",
    "category": "primary-condition",
    "targetAudience": "Adults focusing on cardiovascular wellness",
    "dietaryRestrictionCompatibility": "Pescatarian/Flexitarian",
    "remarks": "Emphasis on whole grains, fruits, vegetables, olive oil, and fish. Low in red meat and processed foods.",
    "standardPortionSize": "Small to Medium",
    "commonInstruction": "Use extra virgin olive oil as the main added fat. Limit salt intake and consume a handful of nuts daily.",
    "duration": {
      "start": new Date("2025-09-01T00:00:00.000Z"),
      "end": new Date("2025-09-07T23:59:59.000Z"),
      "type": "weekly"
    },
    "meals": {
      "Wednesday": {
        "Breakfast": {
          "diet": "Greek Yogurt (low-fat) with Berries and Walnuts",
          "note": "No added sugar.",
          "quantity": "1 cup",
          "timestamp": ""
        },
        "Lunch": {
          "diet": "Large Greek Salad with Feta Cheese and Whole Grain Bread",
          "note": "Dressed with olive oil and lemon.",
          "quantity": "1 slice bread",
          "timestamp": ""
        },
        "Dinner": {
          "diet": "Baked Cod with Roasted Vegetables (zucchini, bell peppers)",
          "note": "Prioritize fatty fish 2-3 times a week.",
          "quantity": "4oz cod",
          "timestamp": ""
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "07:30" },
      { "name": "Lunch", "time": "13:30" },
      { "name": "Dinner", "time": "20:00" }
    ]
  },
  {
    "id": "mt-005",
    "name": "Intermittent Fasting (16:8) Plan",
    "category": "food-habits",
    "targetAudience": "General Adults looking for habit-based weight management",
    "dietaryRestrictionCompatibility": "No specific restrictions (meal content flexible)",
    "remarks": "16-hour fasting window, 8-hour eating window (12 PM to 8 PM). Skip breakfast.",
    "standardPortionSize": "Client-defined",
    "commonInstruction": "During the fasting window, only consume water, black coffee, or plain tea. Ensure nutrient-dense, calorie-sufficient meals during the window.",
    "duration": {
      "start": new Date("2025-11-01T00:00:00.000Z"),
      "end": new Date("2025-12-01T23:59:59.000Z"),
      "type": "custom"
    },
    "meals": {
      "Tuesday": {
        "Lunch": {
          "diet": "Chicken and Vegetable Stir-fry with Brown Rice",
          "note": "First meal of the day; aim for balanced macros.",
          "quantity": "Medium-Large",
          "timestamp": "12:00"
        },
        "Snack": {
          "diet": "Apple slices with a tablespoon of Peanut Butter",
          "note": "Healthy fat and fiber to hold until dinner.",
          "quantity": "1 medium apple",
          "timestamp": "15:30"
        },
        "Dinner": {
          "diet": "Lean Steak with Asparagus and a small baked potato",
          "note": "Last meal of the day; finish by 8 PM.",
          "quantity": "4oz steak",
          "timestamp": "19:30"
        }
      }
    },
    "mealTimes": [
      { "name": "Lunch", "time": "12:00" },
      { "name": "Snack", "time": "15:30" },
      { "name": "Dinner", "time": "19:30" }
    ]
  },
  {
    "id": "mt-006",
    "name": "Low FODMAP Elimination Daily Plan",
    "category": "secondary-issue",
    "targetAudience": "Individuals with diagnosed IBS or severe gut sensitivity",
    "dietaryRestrictionCompatibility": "Low FODMAP",
    "remarks": "Strict elimination phase template (2-6 weeks). All ingredients must be verified Low FODMAP.",
    "standardPortionSize": "Small",
    "commonInstruction": "Strictly check all ingredients for high FODMAPs (e.g., onion, garlic, wheat). Use lactose-free dairy. This is not for long-term use.",
    "duration": {
      "start": new Date("2025-10-15T00:00:00.000Z"),
      "end": new Date("2025-10-15T23:59:59.000Z"),
      "type": "daily"
    },
    "meals": {
      "Thursday": {
        "Breakfast": {
          "diet": "Certified Gluten-Free Oatmeal with Lactose-Free Milk and Strawberries",
          "note": "Limit strawberries to 5 per serving.",
          "quantity": "1/2 cup cooked",
          "timestamp": ""
        },
        "Lunch": {
          "diet": "Plain Baked Chicken Breast with White Rice and Sautéed Carrots",
          "note": "Season with salt, pepper, and chives only.",
          "quantity": "4oz chicken",
          "timestamp": ""
        },
        "Dinner": {
          "diet": "Baked Salmon with Quinoa and Kale",
          "note": "Quinoa serving must be 1 cup cooked or less.",
          "quantity": "4oz salmon",
          "timestamp": ""
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "08:00" },
      { "name": "Mid-morning Snack", "time": "10:30" },
      { "name": "Lunch", "time": "12:30" },
      { "name": "Afternoon Snack", "time": "15:30" },
      { "name": "Dinner", "time": "18:30" }
    ]
  },
  {
    "id": "mt-007",
    "name": "Corporate Energy & Focus Weekly",
    "category": "work",
    "targetAudience": "Sedentary Office Workers (Energy Focus)",
    "dietaryRestrictionCompatibility": "High Fiber, Low Sugar",
    "remarks": "Focuses on steady energy from complex carbs and good fats to prevent afternoon slumps and improve concentration.",
    "standardPortionSize": "Medium",
    "commonInstruction": "Ensure a healthy protein source with every meal. Replace high-sugar snacks with nuts or fruit.",
    "duration": {
      "start": new Date("2025-12-01T00:00:00.000Z"),
      "end": new Date("2025-12-07T23:59:59.000Z"),
      "type": "weekly"
    },
    "meals": {
      "Friday": {
        "Breakfast": {
          "diet": "Whole-grain toast with nut butter and chia seeds",
          "note": "Avoid jelly/jam.",
          "quantity": "2 slices",
          "timestamp": ""
        },
        "Lunch": {
          "diet": "Large Chicken and Quinoa Salad with mixed greens and light vinaigrette",
          "note": "Prep the day before to save time.",
          "quantity": "Medium bowl",
          "timestamp": ""
        },
        "Snack": {
          "diet": "Handful of almonds and an orange",
          "note": "To combat the 3 PM slump.",
          "quantity": "1/4 cup nuts",
          "timestamp": "15:00"
        },
        "Dinner": {
          "diet": "Tofu/Chicken Stir-fry with Brown Rice and lots of colorful vegetables",
          "note": "Use minimal soy sauce.",
          "quantity": "Medium",
          "timestamp": ""
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "07:00" },
      { "name": "Lunch", "time": "12:30" },
      { "name": "Snack", "time": "15:00" },
      { "name": "Dinner", "time": "19:00" }
    ]
  },
  {
    "id": "mt-008",
    "name": "North Indian Vegetarian Base Daily",
    "category": "regional-background",
    "targetAudience": "Individuals familiar with North Indian cuisine seeking healthy options",
    "dietaryRestrictionCompatibility": "Vegetarian",
    "remarks": "Simple, home-style meals. Focuses on seasonal vegetables, lentils, and whole grains (Roti).",
    "standardPortionSize": "Medium",
    "commonInstruction": "Use minimal oil (mustard or ghee) for cooking. Include a fresh salad or curd with lunch for probiotics and fiber.",
    "duration": {
      "start": new Date("2025-10-01T00:00:00.000Z"),
      "end": new Date("2025-10-01T23:59:59.000Z"),
      "type": "daily"
    },
    "meals": {
      "Saturday": {
        "Breakfast": {
          "diet": "Moong Dal Cheela (Savory Lentil Pancake)",
          "note": "Serve with fresh mint chutney, not ketchup.",
          "quantity": "2 pieces",
          "timestamp": ""
        },
        "Lunch": {
          "diet": "Masoor Dal (Red Lentils), 2 Phulka Roti, and Seasonal Sabzi (e.g., Lauki/Zucchini)",
          "note": "Keep Sabzi low-oil.",
          "quantity": "1 bowl dal, 2 rotis",
          "timestamp": ""
        },
        "Snack": {
          "diet": "Roasted Chana (Chickpeas)",
          "note": "A high-protein, fiber-rich snack.",
          "quantity": "1/4 cup",
          "timestamp": "17:00"
        },
        "Dinner": {
          "diet": "Oats Khichdi (Oats and Lentil porridge) with a side of plain curd (yogurt)",
          "note": "Substitute with Brown Rice Khichdi for variety.",
          "quantity": "1 bowl",
          "timestamp": ""
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "08:00" },
      { "name": "Lunch", "time": "13:30" },
      { "name": "Snack", "time": "17:00" },
      { "name": "Dinner", "time": "20:30" }
    ]
  },
  {
    "id": "mt-009",
    "name": "Endurance Carb-Loading Phase 1",
    "category": "expert-review",
    "targetAudience": "Marathon Runners/Triathletes (Pre-Race)",
    "dietaryRestrictionCompatibility": "High Carb, Low Fiber/Fat",
    "remarks": "Template for 3 days prior to an endurance event. Focus on maximizing muscle glycogen stores. Phase 1: High carb/medium fat/low fiber.",
    "standardPortionSize": "Extra Large",
    "commonInstruction": "Maintain high fluid and electrolyte intake. Gradually reduce fat and fiber to aid digestion.",
    "duration": {
      "start": new Date("2025-11-20T00:00:00.000Z"),
      "end": new Date("2025-11-23T23:59:59.000Z"),
      "type": "custom"
    },
    "meals": {
      "Thursday": {
        "Breakfast": {
          "diet": "Large bowl of Oatmeal with Honey and Banana",
          "note": "Ensure sufficient hydration.",
          "quantity": "1.5 cups dry oats",
          "timestamp": ""
        },
        "Lunch": {
          "diet": "Pasta (White Flour) with simple turkey or lean ground beef sauce",
          "note": "Focus on easily digestible starches.",
          "quantity": "Large bowl",
          "timestamp": ""
        },
        "Snack": {
          "diet": "Sports Bar / Energy Chews",
          "note": "",
          "quantity": "1 bar",
          "timestamp": "16:00"
        },
        "Dinner": {
          "diet": "Large portion of White Rice with lean chicken breast and minimal steamed carrots",
          "note": "Start reducing fiber.",
          "quantity": "3 cups rice",
          "timestamp": ""
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "07:00" },
      { "name": "Lunch", "time": "12:00" },
      { "name": "Snack", "time": "16:00" },
      { "name": "Dinner", "time": "18:00" }
    ]
  },
  {
    "id": "mt-010",
    "name": "General Wellness Base Weekly",
    "category": "base-template",
    "targetAudience": "Anyone starting a healthier diet",
    "dietaryRestrictionCompatibility": "Omnivore",
    "remarks": "Simple, balanced, easy-to-follow plan for general health maintenance (1800-2000 Calories).",
    "standardPortionSize": "Medium",
    "commonInstruction": "Fill half your plate with vegetables at lunch and dinner. Incorporate 30 minutes of walking daily.",
    "duration": {
      "start": new Date("2026-01-01T00:00:00.000Z"),
      "end": new Date("2026-01-07T23:59:59.000Z"),
      "type": "weekly"
    },
    "meals": {
      "Monday": {
        "Breakfast": {
          "diet": "Egg Omelette with spinach, mushrooms and 1 slice of whole-wheat toast",
          "note": "",
          "quantity": "2 eggs",
          "timestamp": ""
        },
        "Lunch": {
          "diet": "Tuna Salad (light mayo) on whole-grain crackers with a side of mixed greens",
          "note": "Focus on lean protein.",
          "quantity": "1/2 can tuna",
          "timestamp": ""
        },
        "Dinner": {
          "diet": "Baked Chicken Breast, Quinoa, and Steamed Broccoli",
          "note": "Season with herbs and spices, limit oil.",
          "quantity": "5oz chicken",
          "timestamp": ""
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "08:00" },
      { "name": "Lunch", "time": "13:00" },
      { "name": "Dinner", "time": "19:00" }
    ]
  },
  {
    "id": "mt-011",
    "name": "Tier 1: Budget-Friendly Vegan",
    "category": "tier",
    "targetAudience": "Cost-conscious users interested in plant-based eating",
    "dietaryRestrictionCompatibility": "Vegan/Plant-Based",
    "remarks": "Utilizes affordable staples like beans, lentils, rice, potatoes, and seasonal produce. Focus on high-fiber, filling meals.",
    "standardPortionSize": "Large",
    "commonInstruction": "Meal prep on Sunday to save time and money. Focus on bulk purchases of grains and legumes.",
    "duration": {
      "start": new Date("2025-10-01T00:00:00.000Z"),
      "end": new Date("2025-10-07T23:59:59.000Z"),
      "type": "weekly"
    },
    "meals": {
      "Tuesday": {
        "Breakfast": {
          "diet": "Oatmeal with Banana and Cinnamon",
          "note": "Cook with water and a pinch of salt. No expensive toppings.",
          "quantity": "1 cup dry oats",
          "timestamp": ""
        },
        "Lunch": {
          "diet": "Rice and Black Beans with simple spices (cumin, chili powder, cilantro)",
          "note": "Add canned diced tomatoes for flavor.",
          "quantity": "2 cups",
          "timestamp": ""
        },
        "Snack": {
          "diet": "Large Carrot Sticks",
          "note": "",
          "quantity": "1 cup",
          "timestamp": "16:30"
        },
        "Dinner": {
          "diet": "Lentil Soup with 1 slice of whole-wheat bread",
          "note": "Use inexpensive root vegetables in the soup (carrots, potatoes).",
          "quantity": "Large bowl",
          "timestamp": ""
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "07:30" },
      { "name": "Lunch", "time": "12:30" },
      { "name": "Snack", "time": "16:30" },
      { "name": "Dinner", "time": "18:30" }
    ]
  },
  {
    "id": "mt-012",
    "name": "Diabetic-Friendly Daily Plan",
    "category": "specific-condition",
    "targetAudience": "Individuals managing Type 2 Diabetes",
    "dietaryRestrictionCompatibility": "Low Glycemic Index, Controlled Carbs",
    "remarks": "Focuses on controlled portions, high-fiber, and low glycemic load foods to manage blood sugar.",
    "standardPortionSize": "Controlled",
    "commonInstruction": "Monitor blood glucose levels before and 2 hours after meals. Avoid fruit juices and limit refined grains.",
    "duration": {
      "start": new Date("2025-09-01T00:00:00.000Z"),
      "end": new Date("2025-09-01T23:59:59.000Z"),
      "type": "daily"
    },
    "meals": {
      "Wednesday": {
        "Breakfast": {
          "diet": "Egg Whites and Spinach Scramble with 1/2 whole-wheat English Muffin",
          "note": "Pair with unsweetened coffee/tea.",
          "quantity": "3 egg whites",
          "timestamp": ""
        },
        "Snack": {
          "diet": "Cottage Cheese (low-fat) with a small handful of almonds",
          "note": "Excellent protein and healthy fat.",
          "quantity": "1/2 cup",
          "timestamp": "10:30"
        },
        "Lunch": {
          "diet": "Large mixed green salad with grilled chicken, non-starchy vegetables, and vinegar dressing",
          "note": "Avoid croutons.",
          "quantity": "4oz chicken",
          "timestamp": "13:00"
        },
        "Dinner": {
          "diet": "Baked Tilapia with roasted cauliflower and a small serving of brown rice",
          "note": "Measure the rice portion carefully.",
          "quantity": "4oz tilapia",
          "timestamp": "19:00"
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "07:30" },
      { "name": "Mid-morning Snack", "time": "10:30" },
      { "name": "Lunch", "time": "13:00" },
      { "name": "Dinner", "time": "19:00" }
    ]
  },
  {
    "id": "mt-013",
    "name": "Pre-Natal Balanced Nutrition",
    "category": "specific-condition",
    "targetAudience": "Pregnant women (Second Trimester)",
    "dietaryRestrictionCompatibility": "High Folic Acid & Iron",
    "remarks": "Designed for balanced nutrient intake during pregnancy. Avoid raw fish, unpasteurized dairy, and excessive caffeine.",
    "standardPortionSize": "Medium-High",
    "commonInstruction": "Take prescribed prenatal vitamins daily. Ensure adequate calcium and hydration. Focus on small, frequent meals.",
    "duration": {
      "start": new Date("2026-03-01T00:00:00.000Z"),
      "end": new Date("2026-03-31T23:59:59.000Z"),
      "type": "custom"
    },
    "meals": {
      "Sunday": {
        "Breakfast": {
          "diet": "Whole-wheat Cereal with Fortified Milk and Banana",
          "note": "Ensure milk is pasteurized.",
          "quantity": "1 cup",
          "timestamp": ""
        },
        "Mid-morning Snack": {
          "diet": "Small Greek Yogurt and a small piece of fruit",
          "note": "For protein and calcium.",
          "quantity": "1/2 cup",
          "timestamp": "10:30"
        },
        "Lunch": {
          "diet": "Large Chicken and Spinach Wrap (Whole Grain) with baked chips",
          "note": "Spinach is great for Folic Acid.",
          "quantity": "1 wrap",
          "timestamp": "13:00"
        },
        "Dinner": {
          "diet": "Lean Beef Patty, Sweet Potato, and Steamed Asparagus",
          "note": "Lean beef for iron.",
          "quantity": "4oz patty",
          "timestamp": "19:00"
        }
      }
    },
    "mealTimes": [
      { "name": "Breakfast", "time": "08:00" },
      { "name": "Mid-morning Snack", "time": "10:30" },
      { "name": "Lunch", "time": "13:00" },
      { "name": "Dinner", "time": "19:00" }
    ]
  }
];