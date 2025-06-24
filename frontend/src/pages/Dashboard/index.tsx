import { useUserStore } from "@/store/user.store";
import type { RoleType } from "@/types";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useUserStore();

  return (
    <div className="p-4 flex flex-col justify-start w-full h-full gap-4">
      <h1 className="scroll-m-20 text-start w-fit text-2xl font-extrabold tracking-tight text-balance">
        Links to directly access the dashboard.
      </h1>
      <ul className="flex flex-col gap-4">
        <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
          Team Dashboard
        </h3>
        <li className="flex gap-3">
          <b>-</b>

          <Link
            to="/dashboard/clients"
            className="text-blue-400 hover:underline min-w-14"
          >
            Clients
          </Link>
          <p>
            You can add clients and see the history of the meal plan created for
            each clients. In order to get the meal plan history of individual
            client you need to click on the respective clients name in the
            table.{" "}
            <b>
              Adding client is only possible for team members, also while adding
              clients to the platform team member can assign the client to other
              team members or can assign to themselves.
            </b>
          </p>
        </li>
        <li className="flex gap-3">
          <b>-</b>

          <Link to="/dashboard/meals" className="text-blue-400 hover:underline min-w-14">
            Meals
          </Link>
          <p>
            Create Meals for the client. You need to have the screenshot of the
            excel file of the meal plan for the user you want to create it and
            fill the form. In the form you can skip selecting the client name,
            by doing so you will be able to create meal plan for any client not
            added in the platform and that meal plan will not be saved in the
            platform.
            <b>Multiple images are allowed for a single meal plan but all the images should contain the meal plan for same client.</b>
          </p>
        </li>
      </ul>
      {user &&
        (user?.publicMetadata?.role as RoleType).toLowerCase() === "admin" && (
          <ul className="flex flex-col gap-4">
            <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
              Admin (Extra)
            </h3>
            <li className="flex gap-3">
              <b>-</b>

              <Link
                to="/dashboard/users"
                className="text-blue-400 hover:underline min-w-14"
              >
                Users
              </Link>
              <p>
                Admin can add team members and see all the team members
                associate with the platform with there details.
              </p>
            </li>
            <li className="flex gap-3">
              <b>-</b>

              <Link
                to="/dashboard/clients"
                className="text-blue-400 hover:underline min-w-14"
              >
                Clients
              </Link>
              <p>
                Admin can't create meal plan or add clients to the platform but
                can see the history of the meal plan for each individual
                clients.
              </p>
            </li>
          </ul>
        )}
    </div>
  );
};

export default Dashboard;
