import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BACKEND_BASE_ROUTE, ROUTE_MEAL_PLAN } from "@/lib/constant";
import axios from "axios";
import { useUserStore } from "@/store/user.store";
import { useAuth } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { Input } from "../ui/input";

const newMealPlanSchema = z.object({
  clientId: z.string(),
  sheetUrl: z.string(),
  range: z.string(),
});

const TeamMealSheet = () => {
  const [isLoadingForm, setIsLoadingForm] = useState(false);
  const clientList = useUserStore((state) => state.clientList);
  const { getToken } = useAuth();

  const navigate = useNavigate();

  const form = useForm<z.infer<typeof newMealPlanSchema>>({
    resolver: zodResolver(newMealPlanSchema),
    defaultValues: {
      clientId: "",
      sheetUrl: "",
      range: "Diet!A7:H21",
    },
  });

  const handleSubmitForm = async (
    values: z.infer<typeof newMealPlanSchema>
  ) => {
    setIsLoadingForm(true);

    try {
      const formData = new FormData();
      const clientId = values.clientId;
      const sheetId = values.sheetUrl.split("/d/")[1]?.split("/")[0];

      formData.append("clientId", clientId);
      formData.append("sheetId", sheetId);
      formData.append("range", values.range);

      const token = await getToken();

      const res: any = await axios.post(
        `${BACKEND_BASE_ROUTE}/${ROUTE_MEAL_PLAN}/new-sheet`,
        formData,
        {
          headers: {
            authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(res.data.data);
      if (res.data.error) {
        toast.error(res.data.message);
        return;
      }

      navigate(`/dashboard/meal-template`, {
        state: {
          template: res.data.data,
        },
      });

      toast.success(res.data.message);
    } catch (error: any) {
      console.log(error);
      toast.error(error?.message ? error.message : "Server side error");
    } finally {
      setIsLoadingForm(false);
      form.resetField("clientId");
    }
  };

  return (
    <div className="w-full h-full bg-orange-50 border rounded-lg p-4 flex flex-col gap-4 justify-center items-center">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmitForm)}
          className="space-y-8 w-[18rem] md:w-[26rem]"
        >
          <FormField
            control={form.control}
            name="sheetUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sheet URL</FormLabel>
                <Input value={field.value} onChange={field.onChange} />
                <FormDescription>Please enter the Sheet URL.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="range"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Range</FormLabel>
                <Input
                  value={field.value}
                  defaultValue={form.getValues("range")}
                  onChange={field.onChange}
                />
                <FormDescription>Please enter the Sheet Range.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="clientId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Client</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a client" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {clientList &&
                      clientList.length > 0 &&
                      clientList.map((client) => (
                        <SelectItem value={client.id} key={client.id}>
                          {client.userName}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <FormDescription>Please select the Client.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" loading={isLoadingForm}>
            Submit
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default TeamMealSheet;
