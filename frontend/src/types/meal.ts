// Helper Types

export type IndividualMealType = {
  timestamp: string;
  note: string;
  quantity: string;
  diet: string;
};

export type DailyMealPlanType = {
  // Meal Times key and can have values like 'before-breakfast', 'breakfast', ...etc
  [key: string]: IndividualMealType;
};

export type MealTimeType = {
  name: string; // before-breakfast, breakfast, lunch, ...etc
  time: string; // Time for the specific meal
};

export type MealDurationType = "daily" | "weekly" | "custom";

export type CheckListType = {
  id: string;
  label: string; // CheckList Text
  passed: boolean; // Is CheckList passed
};

export type CheckListStatusType = "started" | "pending" | "passed" | "rejected";
export type MealStatusType = "draft" | "published" | "unpublished";

export type ManualCheckListType = {
  checkLists: CheckListType[];
  status: CheckListStatusType;
  review: {
    by: "SELF" | string;
    comments: string;
    timestamp: Date;
  };
  stage: "SELF" | "FINAL";
};

// Starting Point of Types
export type MealPlanType = {
  id: string;

  title: string;
  description: string;

  meals: {
    // Day keys can be 1, 2, 3, 4 representing days or the date representing the exact date or the Days in Words like Monday, Tuesday, Wednesday, Thursday, ...etc.
    [key: string]: DailyMealPlanType;
  };

  mealTimes: MealTimeType[];

  durations: {
    start: Date;
    end: Date;
    type: MealDurationType;
  };

  manualCheckList: [ManualCheckListType, ManualCheckListType];

  createdBy: string;
  clientId: string;
  templateId: string;
  category: string;

  status: MealStatusType;

  delete: boolean;
  shareable: boolean;

  createdAt: Date;
  updatedAt: Date;
};

export type MealTemplateType = {
  id: string;
  name: string;
  category: string;
  targetAudience: string;
  dietaryRestrictionCompatibility: string;
  remarks: string;
  standardPortionSize: string;
  commonInstruction: string;
  duration: {
    start: Date;
    end: Date;
    type: MealDurationType;
  };

  meals: {
    // Day keys can be 1, 2, 3, 4 representing days or the date representing the exact date or the Days in Words like Monday, Tuesday, Wednesday, Thursday, ...etc.
    [key: string]: DailyMealPlanType;
  };

  mealTimes: MealTimeType[];
};
