import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useNewMealItemDialog } from "@/components/meal-dialog";
import { toast } from "sonner";

export const NewMealItemDialog = () => {
  const { dialogOpen, closeDialog, mealState, handleUpdateMealState, handleResetMealState, handleSaveMealState } = useNewMealItemDialog();

  console.log("NewMealItemDialog: ", { mealState });

  return (
    <Dialog
      open={dialogOpen}
      onOpenChange={(open) => {
        if (!open) {
          closeDialog();
        } else {
            handleResetMealState()
        }
      }}
    >
      <form>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Meal</DialogTitle>
            <DialogDescription>
              Make changes to your meal here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label
                htmlFor={mealState.diet
                  .trim()
                  .replace(" ", "")
                  .toLowerCase()}
              >
                Diet
              </Label>
              <Input
                name={mealState.diet}
                value={mealState.diet}
                onChange={(e) =>
                    handleUpdateMealState("diet", e.target.value)
                }
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Note</Label>
              <Input
                name={mealState.note}
                value={mealState.note}
                onChange={(e) =>
                    handleUpdateMealState("note", e.target.value)
                }
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" onClick={() => {
                handleSaveMealState()
                toast.success("Meal Updated successfully.")
                closeDialog()
            }}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};
