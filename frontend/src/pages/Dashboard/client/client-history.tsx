import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { BACKEND_BASE_ROUTE, ROUTE_MEAL_PLAN } from "@/lib/constant";
import { useUserStore } from "@/store/user.store";
import type { DietPlan, MealPlans } from "@/types";
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import MealPlanTemplate from "@/components/meals/components/MealPlanTemplate";

const ClientHistory = () => {
  const [searchParams] = useSearchParams();
  const clientId = searchParams.get("clientId");
  const { getToken } = useAuth();

  const clientList = useUserStore((state) => state.clientList);
  const teamList = useUserStore((state) => state.teamList);
  const currentUser = useUserStore((state) => state.user);
  const role = currentUser?.publicMetadata.role;

  const [clientDetail, setClientDetail] = useState({ name: "" });
  const [clientHistory, setClientHistory] = useState<MealPlans[] | null>(null);
  const [currentMealPlan, setCurrentMealPlan] = useState<DietPlan | null>(null);

  useEffect(() => {
    clientList.find((client) => {
      if (client.id === clientId) {
        setClientDetail((prev) => ({ ...prev, name: client.userName }));
        return true;
      }
    });
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        const res: any = await axios.post(
          `${BACKEND_BASE_ROUTE}/${ROUTE_MEAL_PLAN}/history/${clientId}`,
          null,
          {
            headers: {
              authorization: `Bearer ${token}`,
            },
          }
        );
        if (res.data.data) {
          var data: MealPlans[] = [];
          res.data.data?.map((item: any) =>
            data.push({
              ...item,
              meals: typeof item.meals === "string" ? JSON.parse(item.meals) : item.meals,
            })
          );
          setClientHistory(data);
        } else {
          toast.error(res.data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error(error instanceof Error ? error.message : "Server error");
      }
    })();
  }, []);

  console.log('Client History: ', clientHistory);
  console.log('Current MealPlan: ', currentMealPlan);

  if (currentMealPlan && clientId)
    return (
      <MealPlanTemplate
        clientName={clientDetail.name}
        item={currentMealPlan}
        onClose={() => setCurrentMealPlan(null)}
        close
      />
    );

  return (
    <div className="h-full w-full flex flex-col gap-4">
      <div className="flex gap-4 justify-between items-center w-full">
        <Input placeholder={`Filter by username`} className="max-w-sm" />
        {role === "team" && (
          <Link to={"/dashboard/meals"}>
            <Button variant="outline">Create Meal Plan</Button>
          </Link>
        )}
      </div>
      <div className="w-full h-full flex flex-col gap-4 mt-2">
        <Label>{clientDetail?.name} Meal History</Label>

        <div className="rounded-md w-full h-fit flex flex-col justify-center items-center gap-6">
          {!clientHistory &&
            [1, 2, 3, 4].map((el) => (
              <Skeleton
                className="h-10 w-full rounded-md border py-12"
                key={el}
              />
            ))}
          {clientHistory?.length === 0 && (
            <Label className="text-lg md:text-xl font-semibold text-orange-400">
              {clientDetail.name} client has no meal plan history
            </Label>
          )}
          {clientHistory &&
            clientHistory.length > 0 &&
            clientHistory?.map((history) => (
              <div className="w-full h-fit border rounded-md py-6 px-3 bg-sidebar text-sidebar-foreground flex justify-between" key={history.id}>
                <div className="flex flex-col gap-0 justify-center items-start">
                  <div className="flex gap-2">
                    <Label>Created By:</Label>
                    <span>
                      {teamList
                        ? teamList.find((team) => team.id === history.createdBy)
                            ?.firstName
                        : "Unknown"}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Label>Created At:</Label>
                    <span>
                      {new Date(history.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-4 items-end">
                  <ExternalLink
                    onClick={(_) => setCurrentMealPlan(history.meals)}
                  />
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ClientHistory;
