import MealSidebar from "@/components/meal-sidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PanelRightIcon } from "lucide-react";
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

const MealLayout = () => {
  const [mealSidebarOpen, setMealSidebarOpen] = useState(true);

  const location = useLocation();

  console.log(location.pathname, location.pathname.split("/"));

  function showSidebar(path: string) {
    const pathArray = location.pathname.split("/");

    return pathArray[pathArray.length - 1] === path;
  }

  return (
    <div className="flex gap-0 h-full w-full">
      {showSidebar("new-meals") && (
        <div className="flex relative justify-center items-center">
          <MealSidebar open={mealSidebarOpen} />
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-7 absolute -top-3",
              mealSidebarOpen ? "-right-10" : "-right-10"
            )}
            onClick={() => setMealSidebarOpen((prev) => !prev)}
          >
            <PanelRightIcon />
          </Button>
        </div>
      )}
      <div className={cn(
        "flex-1 flex justify-center items-center",
        showSidebar("new-meals") ? "mt-6": ""
      )}>
        <Outlet />
      </div>
    </div>
  );
};

export default MealLayout;
