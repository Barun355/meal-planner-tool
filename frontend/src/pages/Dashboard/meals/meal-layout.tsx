import MealSidebar from "@/components/meal-sidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PanelRightIcon } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const MealLayout = () => {
  const [mealSidebarOpen, setMealSidebarOpen] = useState(false);

  return (
    <div className="flex gap-0 h-full w-full">
      <div className="flex relative justify-center items-center">
        <MealSidebar open={mealSidebarOpen} />
        <Button variant="ghost" size="icon" className={cn(
          "size-7 absolute",
          mealSidebarOpen ? "-right-10 top-1.5": "-right-10 -top-5"
        )} onClick={() => setMealSidebarOpen(prev => !prev)}>
          <PanelRightIcon />
        </Button>
      </div>
      <div className="flex-1 flex justify-center items-center">
        <Outlet />
      </div>
    </div>
  );
};

export default MealLayout;
