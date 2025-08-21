import { ClientComboBox } from "./client-combo";

const MealSidebar = ({ open }: { open: boolean }) => {
  console.log(open);
  return (
    <div
      className={`${
        !open ? "w-[0rem] hidden" : "min-w-(--sidebar-width)"
      } transition-all duration-200 ease-in-out overflow-hidden h-full px-2 py-2`}
    >
      <ClientComboBox />
    </div>
  );
};

export default MealSidebar;
