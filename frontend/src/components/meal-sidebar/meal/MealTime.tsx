import { Plus } from "lucide-react";
import type { MealTimeType } from "@/types/meal";
import { useState } from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  restrictToVerticalAxis,
  restrictToParentElement,
} from "@dnd-kit/modifiers";
import MealTimeItem from "@/components/meal-sidebar/meal/MealTimeItem";
import { useMealStore } from "@/store/meal.store";

const MealTime = ({
  mealTimes,
}: {
  mealTimes: MealTimeType[] | undefined;
}) => {
  const { addMealTime, handleRearrangeMealTime, updateMealTime } = useMealStore()
  const [meals, setMeals] = useState<MealTimeType[] | undefined>(mealTimes);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMealName, setNewMealName] = useState("");
  const [newMealTime, setNewMealTime] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setMeals((items) => {
        if (items) {
          const oldIndex = items.findIndex((item) => item.name === active.id);
          const newIndex = items.findIndex((item) => item.name === over?.id);
          const newMealTime = arrayMove(items, oldIndex, newIndex);
          handleRearrangeMealTime(newMealTime);
          return newMealTime;
        }
        return;
      });
    }
  }

  const handleUpdateMealTime = (id: string, name: string, time: string) => {
    const updatedMealTime = meals!.map((meal) => (meal.name === id ? { ...meal, name, time } : meal))
    setMeals(updatedMealTime);
    updateMealTime(id, name, time);
  };

  const handleDeleteMealTime = (id: string) => {
    const deletedMeal = meals!.filter((meal) => meal.name !== id);
    setMeals(deletedMeal);
    handleRearrangeMealTime(deletedMeal);
  };

  const handleAddMealTime = () => {
    if (newMealName.trim() && newMealTime.trim()) {
      const newMeal: MealTimeType = {
        name: newMealName.trim().replace(" ", "-").toLowerCase(),
        time: newMealTime,
      };
      setMeals([...meals!, newMeal]);
      addMealTime(newMeal)
      handleRearrangeMealTime([...meals!, newMeal])
      setNewMealName("");
      setNewMealTime("");
      setShowAddForm(false);
    }
  };

  const cancelAdd = () => {
    setNewMealName("");
    setNewMealTime("");
    setShowAddForm(false);
  };

  return (
    <div className="flex flex-col gap-2 justify-start items-start rounded-md w-full">
      <h1 className="scroll-m-20 text-center text-md font-semibold tracking-tight text-balance">
        Meal Times
      </h1>
      <div className="bg-gray-50 rounded-xl p-4 border-2 border-dashed border-gray-200">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToVerticalAxis, restrictToParentElement]}
        >
          {meals && meals.length > 0 && (
            <SortableContext
              items={meals.map((meal) => meal.name)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3">
                {meals.map((meal) => (
                  <MealTimeItem
                    key={meal.name}
                    meal={meal}
                    onUpdate={handleUpdateMealTime}
                    onDelete={handleDeleteMealTime}
                  />
                ))}
              </div>
            </SortableContext>
          )}
        </DndContext>

        {showAddForm ? (
          <div className="mt-4 bg-white p-4 rounded-lg border border-gray-200 space-y-3">
            <input
              type="text"
              value={newMealName}
              onChange={(e) => setNewMealName(e.target.value)}
              placeholder="Meal name (e.g., mid-morning-snack)"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="time"
              value={newMealTime}
              onChange={(e) => setNewMealTime(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddMealTime}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                Add Meal
              </button>
              <button
                onClick={cancelAdd}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors border-2 border-dashed border-blue-200 hover:border-blue-300"
          >
            <Plus size={20} />
            Add New Meal Time
          </button>
        )}
      </div>
    </div>
  );
};

export default MealTime;
