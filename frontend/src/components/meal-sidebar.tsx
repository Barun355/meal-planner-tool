import { useState } from "react";
import { ClientComboBox } from "./client-combo";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";
import { cn } from "@/lib/utils";
import { TemplateComboBox } from "./template-combo";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import type {
  MealDurationType,
  MealTemplateType,
  MealTimeType,
} from "@/types/meal";
import AddMealTime from "./meal-sidebar/meal/MealTime";
import { useMealStore } from "@/store/meal.store";
import { toast } from "sonner";

const templateList: MealTemplateType[] = [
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
];

const MealSidebar = ({ open }: { open: boolean }) => {
  const { newMeal, setNewMealPlan } = useMealStore();

  const [duration, setDuration] = useState<MealDurationType>(
    newMeal.durations?.type || "daily"
  );

  function handleUpdateMealTime(mealTimes: MealTimeType[]) {
    setNewMealPlan("mealTimes", mealTimes);
  }

  function handleUpdateTemplateList(templateId: string) {
    setNewMealPlan("templateId", templateId);
  }

  function handleUpdateClient(clientId: string) {
    setNewMealPlan("clientId", clientId);
  }

  return (
    <div
      className={cn(
        "transition-all duration-200 ease-in-out overflow-hidden h-full px-2 py-2 flex flex-col gap-[1rem]",
        !open ? "w-[0rem] hidden" : "min-w-(--sidebar-width)"
      )}
    >
      <div className="flex flex-col gap-1 justify-start items-start rounded-md">
        <h1 className="scroll-m-10 text-center text-md font-semibold tracking-tight text-balance">
          Client
        </h1>
        <ClientComboBox defaultClient={newMeal.clientId} onChangeClient={handleUpdateClient} />
      </div>
      <div className="flex flex-col gap-1 justify-start items-start rounded-md">
        <h1 className="scroll-m-10 text-center text-md font-semibold tracking-tight text-balance">
          Duration
        </h1>
        <ToggleGroup type="single" variant="outline" defaultValue={duration}>
          <ToggleGroupItem
            onClick={() => {
              setDuration("daily")
              setNewMealPlan("durations", {...newMeal.durations, type: "daily"})
            }}
            value="daily"
            className="px-3"
          >
            Daily
          </ToggleGroupItem>
          <ToggleGroupItem
            onClick={() => {
              setDuration("weekly")
              setNewMealPlan("durations", {...newMeal.durations, type: "weekly"})
            }}
            value="weekly"
            className="px-3"
          >
            Weekly
          </ToggleGroupItem>
          <ToggleGroupItem
            onClick={() => {
              toast.warning("Currently custom date is not supported")
              setDuration("daily")
              setNewMealPlan("durations", {...newMeal.durations, type: "daily"})
            }}
            value="custom"
            className="px-3"
          >
            Custom
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex flex-col gap-1 justify-start items-start rounded-md">
        <h1 className="scroll-m-10 text-center text-md font-semibold tracking-tight text-balance">
          Templates
        </h1>
        <TemplateComboBox
          defaultTemplateId="all"
          templateList={templateList}
          onChangeMealTemplate={handleUpdateTemplateList}
        />
      </div>

      <div className="flex flex-col gap-1 justify-start items-start rounded-md">
        <h1 className="scroll-m-10 text-center text-md font-semibold tracking-tight text-balance">
          Category
        </h1>
        <Select
          value={newMeal.category}
          onValueChange={(value) => setNewMealPlan("category", value)}
        >
          <SelectTrigger className="w-full mt-0">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectSeparator />
            <ScrollArea className="h-72">
              <SelectGroup>
                <SelectLabel>Template Type</SelectLabel>
                <SelectItem value="expert-review">Expert Review</SelectItem>
                <SelectItem value="base-template">Base Template</SelectItem>
                <SelectItem value="specific-condition">
                  Specific Condition
                </SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectItem value="primary-condition">
                Primary Conditions
              </SelectItem>
              <SelectItem value="secondary-issue">Secondary Issue</SelectItem>
              <SelectItem value="food-habits">Food Habits</SelectItem>
              <SelectItem value="regional-background">
                Regional Background
              </SelectItem>
              <SelectItem value="tier">Tier</SelectItem>
              <SelectItem value="work">Work</SelectItem>
            </ScrollArea>
          </SelectContent>
        </Select>
        <ScrollArea className="w-full h-fit max-h-96 rounded-md border p-2 flex flex-col gap-1 mt-2">
          {templateList.length > 0 &&
            templateList.map((item) => (
              <div
                className="flex h-32 w-full justify-center items-center bg-accent text-accent-foreground rounded-md px-4"
                key={item.id}
              >
                {item.name}
              </div>
            ))}
        </ScrollArea>
      </div>

      <AddMealTime
        mealTimes={newMeal.mealTimes}
        setMealTimes={handleUpdateMealTime}
      />
    </div>
  );
};

export default MealSidebar;
