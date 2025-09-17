<<<<<<< HEAD
import ManualChecklist from "@/components/CheckListSteps/ManualChecklist";
import {
  useNewMealItemDialog,
  type MealInfoType,
} from "@/components/meal-dialog";
import MealCheckListPopover from "@/components/meals/components/MealCheckListPopover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { allCheckPassed } from "@/lib/cheklists";
=======
import { useNewMealItemDialog, type MealInfoType } from "@/components/meal-dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
>>>>>>> feature/meal-plan-v2
import { cn, getStatusColor, getTimeColor, replaceSymbol } from "@/lib/utils";
import { useMealStore } from "@/store/meal.store";
import type { IndividualMealType, MealPlanType } from "@/types/meal";
import { Clock, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const NewMeal = () => {
<<<<<<< HEAD
  const { newMeal, updateNewMealDetail } = useMealStore();
  const [isManualCheckListDialog, setIsManualCheckListDialog] = useState(false);

  console.log("NewMeal: ", newMeal);

  function handleCreateNewMeal(meals: MealPlanType) {
    if (!allCheckPassed(meals.manualCheckList)) {
      setIsManualCheckListDialog(true);
    } else {
      console.log("handleCreateNeMeal: ", meals);
      toast.success("Meal Created.")
      updateNewMealDetail("status", "")
    }
  }

  return (
    <div className="h-full w-full flex flex-col rounded-md justify-center items-center p-2">
      <ManualChecklist
        open={isManualCheckListDialog}
        checkListData={newMeal.manualCheckList!}
        onOpenChange={open => setIsManualCheckListDialog(open)}
      />
      <Tabs defaultValue="grid" className="h-full w-full">
        <div className="flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-center h-fit w-full py-2">
          <div className="flex gap-2 justify-between md:justify-center items-center w-full md:w-auto">
            <div className="flex justify-center items-center gap-2">
              <h1 className="text-base md:text-xl font-semibold">Meal Plan</h1>
              <div
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium",
                  getStatusColor(newMeal?.status!)
                )}
              >
                {newMeal.status}
              </div>
            </div>
            <MealCheckListPopover
              checkList={newMeal.manualCheckList}
              className="ml-4"
            />
          </div>
          <div className="flex gap-2 justify-between md:justify-center items-center w-full md:w-auto">
            <Button
              variant="default"
              onClick={() => handleCreateNewMeal(newMeal as MealPlanType)}
            >
              Create
            </Button>
            <TabsList>
              <TabsTrigger className="min-w-[4rem]" value="grid">
                Grid
              </TabsTrigger>
              <TabsTrigger className="min-w-[4rem]" value="table">
                Table
              </TabsTrigger>
            </TabsList>
          </div>
=======
  const { newMeal } = useMealStore();
  console.log("NewMeal: ", newMeal);
  return (
    <div className="h-full w-full flex flex-col rounded-md justify-center items-center p-2">
      <Tabs defaultValue="grid" className="h-full w-full">
        <div className="flex justify-between items-center h-fit w-full py-2">
          <div className="flex gap-2 items-center justify-center">
            <h1 className="text-base md:text-xl font-semibold">Meal Plan</h1>
            <div
              className={cn(
                "inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium",
                getStatusColor(newMeal?.status!)
              )}
            >
              {newMeal.status}
            </div>
          </div>
          <TabsList>
            <TabsTrigger className="min-w-[4rem]" value="grid">
              Grid
            </TabsTrigger>
            <TabsTrigger className="min-w-[4rem]" value="table">
              Table
            </TabsTrigger>
          </TabsList>
>>>>>>> feature/meal-plan-v2
        </div>
        <TabsContent value="grid" className="">
          <div className="flex-1 bg-accent w-full h-full rounded-md overflow-hidden p-4">
            {newMeal.durations?.type === "daily" ? (
              <DailyMealPlanGridView
                mealPlan={newMeal}
                key={"daily-meal-plan"}
              />
            ) : (
              <WeeklyMealPlanGridView
                mealPlan={newMeal}
                key={"weekly-meal-plan"}
              />
            )}
          </div>
        </TabsContent>
        <TabsContent value="table" className="flex justify-center items-center">
          <p>Table content goes here</p>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const DailyMealPlanGridView = ({
  mealPlan,
}: {
  mealPlan: Partial<MealPlanType>;
}) => {
  const [title, setTitle] = useState(mealPlan.title || "");
  const [description, setDescription] = useState(mealPlan.description || "");

  const [updateState, setUdpateState] = useState({
    editTitle: false,
    editDescription: false,
  });

  return (
    <div className="w-full h-full">
      <div className="flex flex-col gap-0 pb-2">
        {!updateState.editTitle ? (
          <h2
            className="text-lg font-semibold cursor-pointer"
            onClick={() =>
              setUdpateState((prev) => ({ ...prev, editTitle: true }))
            }
          >
            {title || "Add title"}
          </h2>
        ) : (
          <Input
            type="text"
            value={title}
            placeholder="Hit enter to save the title"
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            className="text-lg font-semibold max-w-[12rem]"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (title === "" || !title) {
                  toast.error("Title cannot be empty");
                  return;
                }
                setUdpateState((prev) => ({ ...prev, editTitle: false }));
              }
            }}
          />
        )}
        {!updateState.editDescription ? (
          <p
            className="text-sm font-light cursor-pointer"
            onClick={() =>
              setUdpateState((prev) => ({ ...prev, editDescription: true }))
            }
          >
            {description || "Add description"}
          </p>
        ) : (
          <Textarea
            placeholder="Hit ctrl + enter to save"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
            }}
            className="text-lg font-semibold max-w-[32rem]"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.ctrlKey) {
                if (description === "" || !description) {
                  toast.error("Description cannot be empty");
                  return;
                }
                setUdpateState((prev) => ({ ...prev, editDescription: false }));
              }
            }}
          />
        )}
      </div>

      <div
        className={cn(
          "w-full h-[calc(100vh-11rem)] rounded-md overflow-auto gap-6"
        )}
        style={{
          display: "grid",
          gridTemplateRows: `repeat(1, 1fr)`,
          gridTemplateColumns: `14rem 1fr`,
        }}
      >
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((mealtime) => (
              <div
                className="flex min-h-[10rem] h-full w-full flex-col justify-center items-center bg-slate-200 rounded-md"
                key={mealtime.name}
              >
                <h3 className="font-medium text-gray-900 capitalize">
                  {replaceSymbol(mealtime.name, "capitalize", "-", " ")}
                </h3>
                <div
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${getTimeColor(
                    mealtime.time
                  )}`}
                >
                  <Clock size={14} />
                  {mealtime.time}
                </div>
              </div>
            ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((meal, idx) => (
              <RenderMealItem
                key={idx}
                idx={idx}
                meal={mealPlan.meals!["today"][meal.name]}
<<<<<<< HEAD
                mealInfo={{ day: "today", mealTime: meal.name }}
=======
                mealInfo={{day: "today", mealTime: meal.name}}
>>>>>>> feature/meal-plan-v2
                isDialog
              />
            ))}
        </div>
      </div>
    </div>
  );
};

const WeeklyMealPlanGridView = ({
  mealPlan,
}: {
  mealPlan: Partial<MealPlanType>;
}) => {
<<<<<<< HEAD
  const { updateNewMealDetail } = useMealStore();
=======
  const { updateNewMealDetail } = useMealStore()
>>>>>>> feature/meal-plan-v2
  const [title, setTitle] = useState(mealPlan.title || "");
  const [description, setDescription] = useState(mealPlan.description || "");

  const [updateState, setUdpateState] = useState({
    editTitle: false,
    editDescription: false,
  });

  const colCount = 8;

<<<<<<< HEAD
  console.log("WeeklyMealPlanGridView: ", { mealPlan });
=======
  console.log("WeeklyMealPlanGridView: ", {mealPlan});
>>>>>>> feature/meal-plan-v2
  return (
    <div className="w-full h-full">
      <div className="flex flex-col gap-0 pb-2">
        {!updateState.editTitle ? (
          <h2
            className="text-lg font-semibold cursor-pointer w-fit"
            onClick={() =>
              setUdpateState((prev) => ({ ...prev, editTitle: true }))
            }
          >
            {title || "Add title"}
          </h2>
        ) : (
          <Input
            type="text"
            value={title}
            placeholder="Hit enter to save the title"
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            className="text-lg font-semibold max-w-[12rem]"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
<<<<<<< HEAD
                updateNewMealDetail("title", title);
=======
                updateNewMealDetail("title", title)
>>>>>>> feature/meal-plan-v2
                setUdpateState((prev) => ({ ...prev, editTitle: false }));
              }
            }}
          />
        )}
        {!updateState.editDescription ? (
          <p
            className="text-sm font-light cursor-pointer w-fit"
            onClick={() =>
              setUdpateState((prev) => ({ ...prev, editDescription: true }))
            }
          >
            {description || "Add description"}
          </p>
        ) : (
          <Textarea
            placeholder="Hit ctrl + enter to save"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
            }}
            className="text-lg font-semibold max-w-[32rem]"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.ctrlKey) {
<<<<<<< HEAD
                updateNewMealDetail("description", description);
=======
                updateNewMealDetail("description", description)
>>>>>>> feature/meal-plan-v2
                setUdpateState((prev) => ({ ...prev, editDescription: false }));
              }
            }}
          />
        )}
      </div>

      <div
        className={cn(
          "w-full h-[calc(100vh-11rem)] rounded-md overflow-auto gap-6"
        )}
        style={{
          display: "grid",
          gridTemplateRows: `repeat(1, 1fr)`,
          gridTemplateColumns: `repeat(${colCount}, 14rem)`,
        }}
      >
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((mealtime) => (
              <div
                className="flex min-h-[10rem] h-full w-full flex-col justify-center items-center bg-slate-200 rounded-md"
                key={mealtime.name}
              >
                <h3 className="font-medium text-gray-900 capitalize">
                  {replaceSymbol(mealtime.name, "capitalize", "-", " ")}
                </h3>
                <div
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${getTimeColor(
                    mealtime.time
                  )}`}
                >
                  <Clock size={14} />
                  {mealtime.time}
                </div>
              </div>
            ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((meal, idx) => (
              <RenderMealItem
                key={idx}
                idx={idx}
                meal={mealPlan.meals!["monday"][meal.name]}
<<<<<<< HEAD
                mealInfo={{ day: "monday", mealTime: meal.name }}
=======
                mealInfo={{day: "monday", mealTime: meal.name}}
>>>>>>> feature/meal-plan-v2
                isDialog
              />
            ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((meal, idx) => (
              <RenderMealItem
                key={idx}
                idx={idx}
                meal={mealPlan.meals!["tuesday"][meal.name]}
<<<<<<< HEAD
                mealInfo={{ day: "tuesday", mealTime: meal.name }}
=======
                mealInfo={{day: "tuesday", mealTime: meal.name}}
>>>>>>> feature/meal-plan-v2
                isDialog
              />
            ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((meal, idx) => (
              <RenderMealItem
                key={idx}
                idx={idx}
                meal={mealPlan.meals!["wednesday"][meal.name]}
<<<<<<< HEAD
                mealInfo={{ day: "wednesday", mealTime: meal.name }}
=======
                mealInfo={{day: "wednesday", mealTime: meal.name}}
>>>>>>> feature/meal-plan-v2
                isDialog
              />
            ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((meal, idx) => (
              <RenderMealItem
                key={idx}
                idx={idx}
                meal={mealPlan.meals!["thursday"][meal.name]}
<<<<<<< HEAD
                mealInfo={{ day: "thursday", mealTime: meal.name }}
=======
                mealInfo={{day: "thursday", mealTime: meal.name}}
>>>>>>> feature/meal-plan-v2
                isDialog
              />
            ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((meal, idx) => (
              <RenderMealItem
                key={idx}
                idx={idx}
                meal={mealPlan.meals!["friday"][meal.name]}
<<<<<<< HEAD
                mealInfo={{ day: "friday", mealTime: meal.name }}
=======
                mealInfo={{day: "friday", mealTime: meal.name}}
>>>>>>> feature/meal-plan-v2
                isDialog
              />
            ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((meal, idx) => (
              <RenderMealItem
                key={idx}
                idx={idx}
                meal={mealPlan.meals!["saturday"][meal.name]}
<<<<<<< HEAD
                mealInfo={{ day: "saturday", mealTime: meal.name }}
=======
                mealInfo={{day: "saturday", mealTime: meal.name}}
>>>>>>> feature/meal-plan-v2
                isDialog
              />
            ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          {mealPlan.mealTimes &&
            mealPlan.mealTimes.length > 0 &&
            mealPlan.mealTimes.map((meal, idx) => (
              <RenderMealItem
                key={idx}
                idx={idx}
                meal={mealPlan.meals!["sunday"][meal.name]}
<<<<<<< HEAD
                mealInfo={{ day: "sunday", mealTime: meal.name }}
=======
                mealInfo={{day: "sunday", mealTime: meal.name}}
>>>>>>> feature/meal-plan-v2
                isDialog
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default NewMeal;

<<<<<<< HEAD
=======


>>>>>>> feature/meal-plan-v2
const RenderMealItem = ({
  idx,
  meal,
  mealInfo,
  isDialog = false,
}: {
  idx: number;
  meal: IndividualMealType;
  mealInfo: MealInfoType;
  isDialog?: boolean;
}) => {
  const { openDialog } = useNewMealItemDialog();
  if (meal === undefined || meal.diet === "" || !meal.diet) {
    return (
      <div
        className="flex flex-col justify-center items-center gap-3 p-4 border-3 rounded-md border-border border-dotted w-full h-full min-h-[10rem] hover:border-primary transition-all duration-300 ease-out cursor-pointer relative"
        onClick={() => {
          if (isDialog) {
            openDialog(meal, mealInfo);
          }
        }}
      >
        Add Meal
        <Plus size={14} />
      </div>
    );
  }
  return (
    <div
      className="flex flex-col justify-start items-start gap-3 p-4 border-3 rounded-md border-border border-dotted w-full h-full min-h-[10rem] hover:border-primary transition-all duration-300 ease-out cursor-pointer relative"
      key={idx}
      style={{
        gridRowStart: idx + 2,
      }}
      onClick={() => {
        if (isDialog) {
          openDialog(meal, mealInfo);
        }
      }}
    >
      <span className="font-medium text-gray-900 capitalize text-sm">
        {meal.diet}
      </span>
    </div>
  );
};
