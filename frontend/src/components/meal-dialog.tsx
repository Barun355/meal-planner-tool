import { useMealStore } from "@/store/meal.store";
import type { IndividualMealType } from "@/types/meal";
import { createContext, useContext, useState, type ReactNode } from "react";

export type MealInfoType = {
    day: string;
    mealTime: string;
}

type MealItemDialogType = {
  mealState: IndividualMealType;
  dialogOpen: boolean;
  openDialog: (meal: IndividualMealType, mealInfo: MealInfoType) => void;
  closeDialog: () => void;
  handleUpdateMealState: (key: keyof IndividualMealType, value: string) => void;
  handleResetMealState: () => void;
  handleSaveMealState: () => void;
};

const MealItemDialogContext = createContext<MealItemDialogType | null>(null);

const initialState = {
  diet: "",
  note: "",
  timestamp: "",
  quantity: "",
};

const NewMealItemDialogContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {

  const [mealState, setMealState] = useState<IndividualMealType>(initialState);
  const [mealInfo, setMealInfo] = useState<MealInfoType>({ day: "", mealTime: ""})

  const [dialogOpen, setDialogOpen] = useState(false);
  const { updateMealItem } = useMealStore();

  function openDialog(meal: IndividualMealType, mealInfo: MealInfoType) {
    setMealState(meal);
    setMealInfo(mealInfo);
    setDialogOpen(true);
  }

  console.log("MealContextProvider: ", mealState);
  function closeDialog() {
    setMealState({
      diet: "",
      note: "",
      timestamp: "",
      quantity: "",
    });
    setDialogOpen(false);
  }

  function handleUpdateMealState(key: keyof IndividualMealType, value: string) {
    setMealState((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleResetMealState() {
    setMealState(initialState);
  }

  function handleSaveMealState() {
    // Save the meal state (e.g., send it to an API or store it)
    console.log("Saving meal state:", mealState);

    // Update the meal in the Meal Store (zustand)
    updateMealItem(mealInfo.day, mealInfo.mealTime, mealState);

    // TODO: Update the meal in the DB
  }

  return (
    <MealItemDialogContext.Provider
      value={{
        dialogOpen,
        openDialog,
        closeDialog,
        mealState,
        handleUpdateMealState,
        handleResetMealState,
        handleSaveMealState,
      }}
    >
      {children}
    </MealItemDialogContext.Provider>
  );
};

export const useNewMealItemDialog = () => {
  const context = useContext(MealItemDialogContext);
  if (context === null) {
    throw new Error(
      "useNewMealItemDialog must be used within a NewMealItemDialogContextProvider"
    );
  }
  return context;
};
export default NewMealItemDialogContextProvider;
