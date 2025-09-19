import type {
  IndividualMealType,
  MealPlanType,
  MealTimeType,
  MealDurationType,
} from "@/types/meal";
import { create } from "zustand";

type NewMealDetail =
  | "title"
  | "description"
  | "clientId"
  | "templateId"
  | "category"
  | "status";

interface MealState {
  newMeal: Partial<MealPlanType>;
  addMealTime: ({ name, time }: MealTimeType) => void;
  updateMealItem: (
    day: string,
    mealTime: string,
    state: IndividualMealType
  ) => void;
  updateMealDurationType: (type: MealDurationType) => void;
  updateMealTime: (id: string, name: string, time: string) => void;
  handleRearrangeMealTime: (mealTimes: MealTimeType[]) => void;
  updateNewMealDetail: (key: NewMealDetail, value: string) => void;
  updateIndividualManualCheckList: (id: string | number, done: boolean) => void;
}

const initialMealsStateWeekly = {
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

const initialMealsStateDaily = {
  today: {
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
  newMeal: {
    title: "",
    description: "",
    clientId: "",
    templateId: "",
    category: "all",
    meals: initialMealsStateWeekly,
    manualCheckList: {
      stage: "SELF",
      status: "pending",
      review: { by: "SELF", comments: "", timestamp: new Date() },
      checkLists: [
        { id: 1, label: "Spelling Errors", done: false, priority: 0 },
        { id: 2, label: "Portion Size defined for all items", done: false },
      ],
    },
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
  addMealTime({ name, time }) {
    set((state) => {
      const currentMeal = { ...state.newMeal.meals };
      const updatedMeal = Object.keys(currentMeal).map((day) => ({
        ...state.newMeal.meals![day],
        [name]: { timestamp: time, note: "", diet: "", quantity: "" },
      }));

      console.log("addMealTime::UpdateMeal: ", updatedMeal);
      var finalMeal = {};
      var idx = 0;

      Object.keys(currentMeal).reduce((accumulator: any, currentItem) => {
        accumulator[currentItem] = updatedMeal[idx++];
        return accumulator;
      }, finalMeal);

      console.log("addMealTime::FinalMeal: ", finalMeal, {
        newMeal: { ...state.newMeal, meals: finalMeal },
      });
      return { newMeal: { ...state.newMeal, meals: finalMeal } };
    });
  },
  updateMealItem(day, mealTime, newMeal) {
    set((state) => {
      const updatedMeal = {
        newMeal: {
          ...state.newMeal,
          meals: {
            ...state.newMeal.meals,
            [day]: {
              ...state.newMeal.meals![day],
              [mealTime]: { ...newMeal },
            },
          },
        },
      };
      console.log("udpateMealItem: ", {
        updatedMeal,
        meal: state.newMeal.meals,
      });
      return updatedMeal;
    });
  },
  updateMealDurationType(type) {
    set((state) => {
      const updatedMealDurationType = {
        newMeal: {
          ...state.newMeal,
          meals:
            type === "daily"
              ? initialMealsStateDaily
              : type === "weekly"
              ? initialMealsStateWeekly
              : state.newMeal.meals,
          durations: {
            ...state.newMeal.durations,
            type,
          },
        },
      } as any;
      console.log("updateMealDurationType", { updatedMealDurationType, type });
      return updatedMealDurationType;
    });
  },
  updateMealTime(id, name, time) {
    set((state) => {
      console.log("updateMealTime", { id, name, time });
      const updatedMeal = { ...state.newMeal.meals };
      Object.keys(updatedMeal).map((meal) => {
        const prevMeal = updatedMeal[meal][id];
        updatedMeal[meal][name] = {
          timestamp: prevMeal.timestamp,
          note: prevMeal.note,
          diet: prevMeal.diet,
          quantity: prevMeal.quantity,
        };
        delete updatedMeal[meal][id];
      });

      const updatedMealTimes = state.newMeal.mealTimes?.map((prevTime) =>
        prevTime.name === id ? { name, time } : { ...prevTime }
      );
      console.log("updateMealTime", { updatedMeal, updatedMealTimes });
      return {
        newMeal: {
          ...state.newMeal,
          meals: updatedMeal,
          mealTimes: updatedMealTimes,
        },
      } as any;
    });
  },
  handleRearrangeMealTime(mealTimes) {
    set((state) => {
      const updateMealTimes = {
        newMeal: {
          ...state.newMeal,
          meals: { ...state.newMeal.meals },
          mealTimes,
        },
      };
      console.log("handleRearrangeMealTime: ", {
        updateMealTimes,
        prevMealTimes: state.newMeal.mealTimes,
      });
      return updateMealTimes;
    });
  },
  updateNewMealDetail(key, value) {
    set((state) => ({
      newMeal: {
        ...state.newMeal,
        [key]: value,
      },
    }));
  },
  updateIndividualManualCheckList(id, done) {
    set((state) => {

      // const checklist = state.newMeal.manualCheckList?.checkLists.map(item => id === item.id ? {}))

      const newMeal = {
        ...state.newMeal!,
        manualCheckList: {
          ...state.newMeal.manualCheckList!,
          checkLists: state.newMeal.manualCheckList!.checkLists.map((item) =>
            id === item.id ? { ...item, done } : { ...item }
          ),
        },
      };

      return { newMeal };
    });
  },
}));
