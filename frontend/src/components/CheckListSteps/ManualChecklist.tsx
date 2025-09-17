import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { CheckListType } from "@/types/meal";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useMealStore } from "@/store/meal.store";

export type ManualCheckListPropType = {
  checkListData: CheckListType;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const ManualChecklist = ({
  checkListData,
  onOpenChange,
  open = false,
}: ManualCheckListPropType) => {
  const { updateIndividualManualCheckList } = useMealStore();

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Manual Checklist</AlertDialogTitle>
        </AlertDialogHeader>
        <div className="flex flex-col gap-4">
          {checkListData.checkLists &&
            checkListData.checkLists.length > 0 &&
            checkListData.checkLists.map((item) => (
              <div className="flex w-full justify-between items-center bg-gray-200 p-2 rounded-md" key={item.id}>
                <Label className="" htmlFor={item.label}>
                  {item.label}
                </Label>
                <Checkbox
                  checked={item.done}
                  className="bg-white"
                  onCheckedChange={() => {
                    console.log("inside Checkbox");
                    updateIndividualManualCheckList(item.id, !item.done);
                  }}
                />
              </div>
            ))}
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Next</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ManualChecklist;
