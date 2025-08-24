// Helper Types
export type DailyMealPlanType = {
  // Meal Times key and can have values like 'before-breakfast', 'breakfast', ...etc
  [key: string]: {
    timestamp: string;
    note: string;
    quantity: string;
    diet: string;
  };
};

export type MealTimeType = {
  name: string; // before-breakfast, breakfast, lunch, ...etc
  time: string; // Time for the specific meal
};

export type CheckListType = {
  id: string;
  label: string; // CheckList Text
  passed: boolean; // Is CheckList passed
};

export type CheckListStatus = "started" | "pending" | "passed" | "rejected";
export type MealStatus = "draft" | "published" | "unpublished";

export type ManualCheckListType = {
  checkLists: CheckListType[];
  status: CheckListStatus;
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

  meals: {
    // Day keys can be 1, 2, 3, 4 representing days or the date representing the exact date or the Days in Words like Monday, Tuesday, Wednesday, Thursday, ...etc.
    [key: string]: DailyMealPlanType;
  };

  mealTimes: MealTimeType[];

  durations: {
    start: Date;
    end: Date;
    type: "daily" | "weekly" | "custom";
  };

  manualCheckList: [ManualCheckListType, ManualCheckListType];

  createdBy: string;
  clientId: string;
  templateId: string;

  mealStatus: MealStatus;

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
    type: "daily" | "weekly";
  };

  meals: {
    // Day keys can be 1, 2, 3, 4 representing days or the date representing the exact date or the Days in Words like Monday, Tuesday, Wednesday, Thursday, ...etc.
    [key: string]: DailyMealPlanType;
  };

  mealTimes: MealTimeType[];
};
