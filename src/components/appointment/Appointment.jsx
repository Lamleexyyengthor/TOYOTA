import { Outlet } from "react-router-dom";
import StatusButton from "./Statusbutton";

const Appointment = () => {
  return (
    <div className="border bg-[#F1F1F1] min-h-screen p-2 sm:p-2 lg:p-4">
      <div className=" ax-w-7xl mx-auto">
        {/* Status Buttons */}
        <StatusButton />
        <Outlet />
      </div>
    </div>
  );
};

export default Appointment;
