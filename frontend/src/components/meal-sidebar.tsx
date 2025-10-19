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
import { ScrollArea } from "@/components/ui/scroll-area";
import type {
  MealDurationType,
} from "@/types/meal";
import MealTime from "./meal-sidebar/meal/MealTime";
import { useMealStore } from "@/store/meal.store";
import { toast } from "sonner";
import { templateList } from "@/lib/constant";
import { Badge } from "./ui/badge";

const MealSidebar = ({ open }: { open: boolean }) => {
  const { newMeal, updateNewMealDetail, updateMealDurationType } = useMealStore();

  const [duration, setDuration] = useState<MealDurationType>(
    newMeal.durations?.type || "daily"
  );

  const filteredTemplates =
    !newMeal.category || newMeal.category === "all"
      ? templateList
      : templateList.filter((t) => t.category === newMeal.category);

  function handleUpdateTemplateList(templateId: string) {
    updateNewMealDetail("templateId", templateId);
  }

  function handleUpdateClient(clientId: string) {
    updateNewMealDetail("clientId", clientId);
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
              updateMealDurationType("daily")
            }}
            value="daily"
            className="px-3"
          >
            Daily
          </ToggleGroupItem>
          <ToggleGroupItem
            onClick={() => {
              setDuration("weekly")
              updateMealDurationType("weekly")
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
              updateMealDurationType("daily")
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
          onValueChange={(value) => updateNewMealDetail("category", value)}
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
        <ScrollArea className="w-full h-96 overflow-y-auto rounded-md border p-2 flex flex-col gap-2 mt-1">
          <div className="flex flex-col gap-2">
            {filteredTemplates.length > 0 ? (
              filteredTemplates.map((item) => (
                <SidebarTemplateCard
                  key={item.id}
                  template={item}
                  isSelected={newMeal.templateId === item.id}
                  onClick={() => updateNewMealDetail("templateId", item.id)}
                />
              ))
            ) : (
              <div className="text-center text-sm text-muted-foreground py-4">
                No templates found.
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      <MealTime
        mealTimes={newMeal.mealTimes}
      />
    </div>
  );
};

export default MealSidebar;


interface SidebarTemplateCardProps {
  template: (typeof templateList)[0];
  isSelected: boolean;
  onClick: () => void;
}

const SidebarTemplateCard = ({
  template,
  isSelected,
  onClick,
}: SidebarTemplateCardProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-64 h-32 text-left p-3 border rounded-lg transition-colors flex flex-col gap-2",
        isSelected
          ? "border-primary bg-primary/10"
          : "border-border hover:border-foreground/20"
      )}
    >
      <div className="flex flex-col justify-between items-start gap-3">
        <h3 className="font-semibold text-sm">{template.name}</h3>
        <Badge variant={isSelected ? "default" : "secondary"}>
          {template.category}
        </Badge>
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2">
        {template.remarks}
      </p>
    </button>
  );
};
