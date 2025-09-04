import MealSidebar from "@/components/meal-sidebar";
import MealPreview from "@/components/meals/MealPreview";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { PanelRightIcon } from "lucide-react";
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

const MealLayout = () => {
  const [mealSidebarOpen, setMealSidebarOpen] = useState(true);
  const [openMealPreview, setOpenMealPreview] = useState(false);

  const location = useLocation();

  console.log(location.pathname, location.pathname.split("/"));

  function showSidebar(path: string[]) {
    const pathArray = location.pathname.split("/");
    return path.includes(pathArray[pathArray.length - 1]);
  }

  return (
    <div className="flex gap-0 h-full w-full">
      {showSidebar(["new-meals"]) && (
        <ScrollArea className="flex relative justify-center items-center max-h-screen">
          <MealSidebar open={mealSidebarOpen} />
          <div
            className={cn(
              "flex gap-4 justify-start items-center w-[16rem]",
              "absolute -top-3 -right-[var(--sidebar-width)]"
            )}
          >
            <Button
              variant="ghost"
              size="icon"
              className={cn("size-7")}
              onClick={() => setMealSidebarOpen((prev) => !prev)}
            >
              <PanelRightIcon />
            </Button>
            <div className="flex items-center space-x-2">
              <Switch id="meal-preview" checked={openMealPreview} onCheckedChange={(checked) => setOpenMealPreview(checked)} />
              <Label htmlFor="meal-preview">Meal Preview</Label>
            </div>
          </div>
        </ScrollArea>
      )}
      <div
        className={cn(
          "flex-1 flex justify-center items-center h-[calc(100vh-1rem)] overflow-hidden",
          showSidebar(["new-meals"]) ? "mt-6" : ""
        )}
      >
        {
          !openMealPreview ? (
            <Outlet />
          ) : (
            <MealPreview />
          )
        }
      </div>
    </div>
  );
};

export default MealLayout;
