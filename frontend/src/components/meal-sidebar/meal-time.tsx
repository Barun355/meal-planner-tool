import { Plus, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { MealTimeType } from "@/types/meal";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";

const addMealSchema = z.object({
  name: z.string(),
  time: z.string(),
});

const handleAddMealTime = ({
  mealTimes,
  setMealTimes,
}: {
  mealTimes: MealTimeType[];
  setMealTimes: React.Dispatch<React.SetStateAction<MealTimeType[]>>;
}) => {
  const [addMealModal, setAddMealModal] = useState(false)

  const addMealForm = useForm<z.infer<typeof addMealSchema>>({
    resolver: zodResolver(addMealSchema),
    defaultValues: {
      name: "Break Fast",
      time: "10:00 am",
    },
  });

  const handleAddMealTime = (values: z.infer<typeof addMealSchema>) => {
    setMealTimes([...mealTimes, { name: values.name, time: values.time }]);
    addMealForm.reset({
      name: "",
      time: "",
    });
    setAddMealModal(false)
  };

  return (
    <div className="flex flex-col gap-2 justify-start items-start rounded-md w-full">
      <h1 className="scroll-m-20 text-center text-md font-semibold tracking-tight text-balance">
        Meal Times
      </h1>
      <div className="flex flex-col gap-3 w-full">
        <ScrollArea className="flex flex-col gap-0 w-full h-48">
          {mealTimes.length > 0 &&
            mealTimes.map((meal) => (
              <div
                className="flex justify-between items-start relative w-full rounded-md mb-2"
                key={meal.name}
              >
                <div className="flex flex-col gap-0">
                  <span className="text-[16px] leading-[1.6] text-foreground">{meal.name}</span>
                  <span className="text-sm text-foreground">{meal.time}</span>
                </div>
                <X
                  className="bg-accent rounded-md p-1 h-[1.2rem] w-[1.2rem] absolute top-1 right-4 cursor-pointer"
                  onClick={() => {
                    setMealTimes((prev) =>
                      prev.filter((item) => item.name !== meal.name)
                    );
                  }}
                />
              </div>
            ))}
        </ScrollArea>

        <Dialog open={addMealModal} onOpenChange={setAddMealModal}>
          <DialogTrigger asChild>
            <div className="flex justify-center items-center w-full gap-2 py-2 cursor-pointer bg-accent text-accent-foreground rounded-md">
              <span className="text-sm text-foreground">Add Meal Time</span>
              <Plus className="w-[1rem] h-[1rem]" />
            </div>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <Form {...addMealForm}>
              <form onSubmit={addMealForm.handleSubmit(handleAddMealTime)}>
                <DialogHeader>
                  <DialogTitle>Add Meal</DialogTitle>
                  <DialogDescription>Add the meal time</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4">
                  <div className="grid gap-3">
                    <FormField
                      control={addMealForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor="meal-name">Meal Name</FormLabel>
                          <Input
                            id="meal-name"
                            name="meal-name"
                            value={field.value}
                            onChange={field.onChange}
                          />
                          <FormDescription>
                            Please add the meal name.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid gap-3">
                    <FormField
                      control={addMealForm.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor="meal-name">Meal Time</FormLabel>
                          <Input
                            id="meal-time"
                            name="meal-time"
                            value={field.value}
                            onChange={field.onChange}
                          />
                          <FormDescription>
                            Please add the meal time.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Add Meal</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default handleAddMealTime;
