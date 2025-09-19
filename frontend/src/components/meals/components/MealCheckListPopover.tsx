import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { allCheckPassed } from "@/lib/cheklists";
import { cn } from "@/lib/utils";
import type { CheckListType } from "@/types/meal";
import { Check, ListChecks, X } from "lucide-react";
import { useEffect, useState } from "react";

const MealCheckListPopover = ({
  className,
  checkList,
}: {
  className?: string;
  passed?: boolean;
  checkList?: CheckListType;
}) => {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    setPassed(allCheckPassed(checkList!));
  }, [checkList]);

  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          "cursor-pointer p-1 rounded-sm",
          className,
          passed ? "bg-green-50" : "bg-red-50"
        )}
      >
        <ListChecks stroke={`var(--color-${passed ? "green" : "red"}-600)`} />
      </PopoverTrigger>
      <PopoverContent className="flex flex-col justify-center items-start w-fit p-4 rounded-sm gap-2">
        <span className="text-lg text-start font-bold">
          {passed ? "All check list passed" : "Some or all checklist failed."}
        </span>
        {checkList && checkList.checkLists.length > 0 && (
          <div className="flex flex-col justify-start items-start w-full gap-2">
            {checkList.checkLists.map((check) => (
              <span
                className={cn(
                  "text-sm text-start py-1 px-3 rounded-full w-fit flex justify-center items-center gap-1",
                  check.done
                    ? "text-green-600 bg-red-50"
                    : "text-red-600 bg-red-50"
                )}
                key={check.id}
              >
                {check.done ? <Check className="h-4 w-4" />: <X className="h-4 w-4" />}
                {check.label || "Check not available"}
              </span>
            ))}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default MealCheckListPopover;
