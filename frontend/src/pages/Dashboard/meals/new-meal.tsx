import NotFoundMeal from "@/components/meals/NotFoundMeal";
import TeamMealGemini from "@/components/meals/TeamMealGemini";
import TeamMealSheet from "@/components/meals/TeamMealSheet";
import { useFeatureFlagStore } from "@/store/featureFlag.store";
import { useUserStore } from "@/store/user.store";


const NewMeal = () => {
  const { getCurrentUserRole } = useUserStore();
  const isCreateMealViaSheet = useFeatureFlagStore(state => state.createMealViaSheet);

  switch (getCurrentUserRole()) {
    case "team":
      return isCreateMealViaSheet ? <TeamMealSheet /> : <TeamMealGemini />;
    default:
      return <NotFoundMeal />;
  }
};

export default NewMeal;
