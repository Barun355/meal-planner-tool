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
      <ul>
        <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
          Team Dashboard
        </h3>
        <li>
          <b>-</b>
          <Link to="/dashboard" className="text-blue-400 hover:underline">
            Dashboard
          </Link>
        </li>
        <li>
          <b>-</b>
          <Link
            to="/dashboard/clients"
            className="text-blue-400 hover:underline"
          >
            Clients
          </Link>
        </li>
        <li>
          <b>-</b>
          <Link to="/dashboard/meals" className="text-blue-400 hover:underline">
            Meals
          </Link>
        </li>
      </ul>
      {user && (user?.publicMetadata?.role as RoleType).toLowerCase() === "admin" && (
        <ul>
          <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
            Admin (Extra)
          </h3>
          <li>
            <b>-</b>
            <Link
              to="/dashboard/users"
              className="text-blue-400 hover:underline"
            >
              Users
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
