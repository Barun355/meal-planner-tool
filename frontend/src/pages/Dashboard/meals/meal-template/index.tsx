import { MealTemplateCard } from "@/components/meals/components/MealTemplateCard";
import { SearchForm } from "@/components/search-form";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { templateList } from "@/lib/constant";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const MealTemplate = () => {
  const [category, setCategory] = useState<string>("");
  const [sortByName, setSortByName] = useState<boolean>(true);

  return (
    <div className="p-4  h-full w-full rounded-md flex flex-col gap-2">
      <div className="flex w-full h-fit pt-4 pb-1 items-center justify-between">
        <h1 className="text-lg font-bold">Meal Template</h1>
        <Button variant="outline">New Template</Button>
      </div>
      <div className="flex w-full justify-end items-center h-fit">
        <SearchForm placeHolder="Search the templates" />
        <FilterMenu
          category={category}
          sortByName={sortByName}
          onChangeCategory={setCategory}
          onChangeSortByName={setSortByName}
        />
      </div>
      <div className="flex flex-wrap gap-4 justify-center items-center overflow w-full overflow-y-auto pb-4 mt-4">
        {templateList.length > 0 &&
          templateList.map((item) => (
            <MealTemplateCard
              template={{
                id: item.id,
                name: item.name,
                category: item.category,
                duration: item.duration.type,
                createdBy: "Sikita",
                description: item.remarks,
                createdAt: `${new Date()}`,
              }}
              key={item.id}
            />
          ))}
      </div>
    </div>
  );
};

export default MealTemplate;

function FilterMenu({
  category,
  sortByName,
  onChangeCategory,
  onChangeSortByName,
}: {
  category?: string;
  sortByName?: boolean;
  onChangeCategory?: (category: string) => void;
  onChangeSortByName?: (sortByName: boolean) => void;
}) {
  return (
    <div className="flex gap-2">
      <div className="flex flex-col gap-1 justify-start items-start rounded-md">
        <Select value={category || "all"} onValueChange={onChangeCategory}>
          <SelectTrigger className="w-full min-w-32 bg-white mt-0">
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
      </div>
      <Button
        variant={"outline"}
        className="hover:bg-none"
        onClick={() => onChangeSortByName!(!sortByName)}
      >
        Sort by Name{" "}
        {sortByName ? (
          <div className="flex gap-1">
            <span className="text-muted-foreground text-xs">A-Z</span>
            <ChevronDown className="ml-1" />
          </div>
        ) : (
          <div className="flex gap-1">
            <span className="text-muted-foreground text-xs">Z-A</span>
            <ChevronUp className="ml-1" />
          </div>
        )}
      </Button>
    </div>
  );
}
