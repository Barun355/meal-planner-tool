import type { MealPlans } from "@/types";
import type { MealPlanType, MealTimeType } from "@/types/meal";
import { create } from "zustand";

interface MealState {
  meals: MealPlans[];
  newMeal: Partial<MealPlanType>;
  setNewMealPlan: (key: string, value: any) => void;
  addMealTime: ({name, time}: MealTimeType) => void;
}

const initialMealsState = {
  monday: {
    "early-morning": {
      timestamp: "06:30",
      note: "These help work on insulin sensitivity and thus blood sugar management naturally.",
      diet: "1-2 glasses plain water + 1/2 overnight soaked cinnamon stick + 5 almonds + 2 walnut halves",
      quantity: "1 serving",
    },
    breakfast: {
      timestamp: "08:00",
      note: "A balanced breakfast to kickstart your metabolism.",
      diet: "1 serving of oatmeal with fruits and nuts",
      quantity: "1 serving",
    },
    "mid-meal": {
      timestamp: "10:30",
      note: "A healthy snack to keep you energized.",
      diet: "1 serving of mixed nuts",
      quantity: "1 serving",
    },
    lunch: {
      timestamp: "12:30",
      note: "A wholesome lunch to refuel your body.",
      diet: "1 serving of grilled chicken with quinoa and vegetables",
      quantity: "1 serving",
    },
    "evening-snack": {
      timestamp: "15:00",
      note: "A light snack to keep you going.",
      diet: "1 serving of yogurt with fruits",
      quantity: "1 serving",
    },
    dinner: {
      timestamp: "18:30",
      note: "A satisfying dinner to end your day.",
      diet: "1 serving of baked salmon with sweet potatoes and broccoli",
      quantity: "1 serving",
    },
    "post-dinner": {
      timestamp: "21:00",
      note: "A light snack to satisfy your cravings.",
      diet: "1 serving of herbal tea with dark chocolate",
      quantity: "1 serving",
    },
  },
  tuesday: {
    "early-morning": {
      timestamp: "06:30",
      note: "These help work on insulin sensitivity and thus blood sugar management naturally.",
      diet: "1-2 glasses plain water + 1/2 overnight soaked cinnamon stick + 5 almonds + 2 walnut halves",
      quantity: "1 serving",
    },
    breakfast: {
      timestamp: "08:00",
      note: "A balanced breakfast to kickstart your metabolism.",
      diet: "1 serving of oatmeal with fruits and nuts",
      quantity: "1 serving",
    },
    "mid-meal": {
      timestamp: "10:30",
      note: "A healthy snack to keep you energized.",
      diet: "1 serving of mixed nuts",
      quantity: "1 serving",
    },
    lunch: {
      timestamp: "12:30",
      note: "A wholesome lunch to refuel your body.",
      diet: "1 serving of grilled chicken with quinoa and vegetables",
      quantity: "1 serving",
    },
    "evening-snack": {
      timestamp: "15:00",
      note: "A light snack to keep you going.",
      diet: "1 serving of yogurt with fruits",
      quantity: "1 serving",
    },
    dinner: {
      timestamp: "18:30",
      note: "A satisfying dinner to end your day.",
      diet: "1 serving of baked salmon with sweet potatoes and broccoli",
      quantity: "1 serving",
    },
    "post-dinner": {
      timestamp: "21:00",
      note: "A light snack to satisfy your cravings.",
      diet: "1 serving of herbal tea with dark chocolate",
      quantity: "1 serving",
    },
  },
  wednesday: {
    "early-morning": {
      timestamp: "06:30",
      note: "These help work on insulin sensitivity and thus blood sugar management naturally.",
      diet: "1-2 glasses plain water + 1/2 overnight soaked cinnamon stick + 5 almonds + 2 walnut halves",
      quantity: "1 serving",
    },
    breakfast: {
      timestamp: "08:00",
      note: "A balanced breakfast to kickstart your metabolism.",
      diet: "1 serving of oatmeal with fruits and nuts",
      quantity: "1 serving",
    },
    "mid-meal": {
      timestamp: "10:30",
      note: "A healthy snack to keep you energized.",
      diet: "1 serving of mixed nuts",
      quantity: "1 serving",
    },
    lunch: {
      timestamp: "12:30",
      note: "A wholesome lunch to refuel your body.",
      diet: "1 serving of grilled chicken with quinoa and vegetables",
      quantity: "1 serving",
    },
    "evening-snack": {
      timestamp: "15:00",
      note: "A light snack to keep you going.",
      diet: "1 serving of yogurt with fruits",
      quantity: "1 serving",
    },
    dinner: {
      timestamp: "18:30",
      note: "A satisfying dinner to end your day.",
      diet: "1 serving of baked salmon with sweet potatoes and broccoli",
      quantity: "1 serving",
    },
    "post-dinner": {
      timestamp: "21:00",
      note: "A light snack to satisfy your cravings.",
      diet: "1 serving of herbal tea with dark chocolate",
      quantity: "1 serving",
    },
  },
  thursday: {
    "early-morning": {
      timestamp: "06:30",
      note: "These help work on insulin sensitivity and thus blood sugar management naturally.",
      diet: "1-2 glasses plain water + 1/2 overnight soaked cinnamon stick + 5 almonds + 2 walnut halves",
      quantity: "1 serving",
    },
    breakfast: {
      timestamp: "08:00",
      note: "A balanced breakfast to kickstart your metabolism.",
      diet: "1 serving of oatmeal with fruits and nuts",
      quantity: "1 serving",
    },
    "mid-meal": {
      timestamp: "10:30",
      note: "A healthy snack to keep you energized.",
      diet: "1 serving of mixed nuts",
      quantity: "1 serving",
    },
    lunch: {
      timestamp: "12:30",
      note: "A wholesome lunch to refuel your body.",
      diet: "1 serving of grilled chicken with quinoa and vegetables",
      quantity: "1 serving",
    },
    "evening-snack": {
      timestamp: "15:00",
      note: "A light snack to keep you going.",
      diet: "1 serving of yogurt with fruits",
      quantity: "1 serving",
    },
    dinner: {
      timestamp: "18:30",
      note: "A satisfying dinner to end your day.",
      diet: "1 serving of baked salmon with sweet potatoes and broccoli",
      quantity: "1 serving",
    },
    "post-dinner": {
      timestamp: "21:00",
      note: "A light snack to satisfy your cravings.",
      diet: "1 serving of herbal tea with dark chocolate",
      quantity: "1 serving",
    },
  },
  friday: {
    "early-morning": {
      timestamp: "06:30",
      note: "These help work on insulin sensitivity and thus blood sugar management naturally.",
      diet: "1-2 glasses plain water + 1/2 overnight soaked cinnamon stick + 5 almonds + 2 walnut halves",
      quantity: "1 serving",
    },
    breakfast: {
      timestamp: "08:00",
      note: "A balanced breakfast to kickstart your metabolism.",
      diet: "1 serving of oatmeal with fruits and nuts",
      quantity: "1 serving",
    },
    "mid-meal": {
      timestamp: "10:30",
      note: "A healthy snack to keep you energized.",
      diet: "1 serving of mixed nuts",
      quantity: "1 serving",
    },
    lunch: {
      timestamp: "12:30",
      note: "A wholesome lunch to refuel your body.",
      diet: "1 serving of grilled chicken with quinoa and vegetables",
      quantity: "1 serving",
    },
    "evening-snack": {
      timestamp: "15:00",
      note: "A light snack to keep you going.",
      diet: "1 serving of yogurt with fruits",
      quantity: "1 serving",
    },
    dinner: {
      timestamp: "18:30",
      note: "A satisfying dinner to end your day.",
      diet: "1 serving of baked salmon with sweet potatoes and broccoli",
      quantity: "1 serving",
    },
    "post-dinner": {
      timestamp: "21:00",
      note: "A light snack to satisfy your cravings.",
      diet: "1 serving of herbal tea with dark chocolate",
      quantity: "1 serving",
    },
  },
  saturday: {
    "early-morning": {
      timestamp: "06:30",
      note: "These help work on insulin sensitivity and thus blood sugar management naturally.",
      diet: "1-2 glasses plain water + 1/2 overnight soaked cinnamon stick + 5 almonds + 2 walnut halves",
      quantity: "1 serving",
    },
    breakfast: {
      timestamp: "08:00",
      note: "A balanced breakfast to kickstart your metabolism.",
      diet: "1 serving of oatmeal with fruits and nuts",
      quantity: "1 serving",
    },
    "mid-meal": {
      timestamp: "10:30",
      note: "A healthy snack to keep you energized.",
      diet: "1 serving of mixed nuts",
      quantity: "1 serving",
    },
    lunch: {
      timestamp: "12:30",
      note: "A wholesome lunch to refuel your body.",
      diet: "1 serving of grilled chicken with quinoa and vegetables",
      quantity: "1 serving",
    },
    "evening-snack": {
      timestamp: "15:00",
      note: "A light snack to keep you going.",
      diet: "1 serving of yogurt with fruits",
      quantity: "1 serving",
    },
    dinner: {
      timestamp: "18:30",
      note: "A satisfying dinner to end your day.",
      diet: "1 serving of baked salmon with sweet potatoes and broccoli",
      quantity: "1 serving",
    },
    "post-dinner": {
      timestamp: "21:00",
      note: "A light snack to satisfy your cravings.",
      diet: "1 serving of herbal tea with dark chocolate",
      quantity: "1 serving",
    },
  },
  sunday: {
    "early-morning": {
      timestamp: "06:30",
      note: "These help work on insulin sensitivity and thus blood sugar management naturally.",
      diet: "1-2 glasses plain water + 1/2 overnight soaked cinnamon stick + 5 almonds + 2 walnut halves",
      quantity: "1 serving",
    },
    breakfast: {
      timestamp: "08:00",
      note: "A balanced breakfast to kickstart your metabolism.",
      diet: "1 serving of oatmeal with fruits and nuts",
      quantity: "1 serving",
    },
    "mid-meal": {
      timestamp: "10:30",
      note: "A healthy snack to keep you energized.",
      diet: "1 serving of mixed nuts",
      quantity: "1 serving",
    },
    lunch: {
      timestamp: "12:30",
      note: "A wholesome lunch to refuel your body.",
      diet: "1 serving of grilled chicken with quinoa and vegetables",
      quantity: "1 serving",
    },
    "evening-snack": {
      timestamp: "15:00",
      note: "A light snack to keep you going.",
      diet: "1 serving of yogurt with fruits",
      quantity: "1 serving",
    },
    dinner: {
      timestamp: "18:30",
      note: "A satisfying dinner to end your day.",
      diet: "1 serving of baked salmon with sweet potatoes and broccoli",
      quantity: "1 serving",
    },
    "post-dinner": {
      timestamp: "21:00",
      note: "A light snack to satisfy your cravings.",
      diet: "1 serving of herbal tea with dark chocolate",
      quantity: "1 serving",
    },
  },
};

export const useMealStore = create<MealState>()((set) => ({
  meals: [],
  newMeal: {
    title: "",
    description: "",
    clientId: "",
    templateId: "",
    category: "all",
    meals: initialMealsState,
    durations: {
      start: new Date(),
      end: new Date(),
      type: "weekly",
    },
    mealTimes: [
      { name: "early-morning", time: "06:30" },
      { name: "breakfast", time: "08:00" },
      { name: "mid-meal", time: "10:30" },
      { name: "lunch", time: "12:30" },
      { name: "evening-snack", time: "15:00" },
      { name: "dinner", time: "18:30" },
      { name: "post-dinner", time: "21:00" },
    ],
    status: "draft",
  },
  setNewMealPlan(key: string, value: any) {
    console.log({ key, value });
    set((state) => ({ newMeal: { ...state.newMeal, [key]: value } }));
  },
  addMealTime({name, time}: MealTimeType) {
    set((state) => {

      const currentMeal = { ...state.newMeal.meals}
      const updatedMeal = Object.keys(currentMeal).map(day => ({...state.newMeal.meals![day], [name]: {timestamp: time, note: "", diet: "", quantity: ""}}))

      console.log("addMealTime-UpdateMeal: ", updatedMeal)
      var finalMeal = {};
      var idx = 0;


      Object.keys(currentMeal).reduce((accumulator: any, currentItem) => {
        console.log("addMealTime-Acc: ", {accumulator, currentItem, idx })
        accumulator[currentItem] = updatedMeal[idx++];
        return accumulator;
      }, finalMeal)

      console.log("adMealTime-FinalMeal: ", finalMeal)
      return finalMeal
    })
  },
}));
