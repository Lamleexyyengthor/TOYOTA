import {
  Home,
  Users,
  Gift,
  MemoryStick,
  CarFront,
  ClockPlus,
  LogOut,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { faScrewdriverWrench } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logo from "../assets/Laotoyota.png";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const currentPath = location.pathname; // ເພີ່ມການກຳນົດ currentPath

  // ກຳນົດ isAppointmentActive ຈາກ current path
  const isAppointmentActive = currentPath === "/apm";

  const handleLinkClick = () => {
    // Close sidebar on link click on mobile/tablet view
    if (window.innerWidth < 1280) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Mobile/Tablet Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 xl:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 xl:relative xl:translate-x-0 transition-transform duration-300 ease-in-out z-50
          w-64 sm:w-72 md:w-80 lg:w-72 xl:w-64 bg-[#E52020] text-white h-full overflow-y-auto
          ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full xl:translate-x-0"
          }
        `}
      >
        {/* Logo Section */}
        <div className="p-3 sm:p-4 lg:p-6 flex items-center justify-center relative">
          <div className="flex items-center gap-3">
            <img
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 bg-white rounded-full flex-shrink-0"
              src={logo}
            ></img>
          </div>
          {/* Close button for mobile/tablet */}
          <button
            className="xl:hidden text-white absolute top-3 right-3 p-2 cursor-pointer hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} className="sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="px-2 sm:px-3 lg:px-4 pb-4 space-y-1">
          <Link
            to="/dashboard"
            className={`${
              currentPath === "/dashboard"
                ? "bg-white text-[#E52020]"
                : "bg-[#E52020] text-white"
            } flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white hover:text-[#E52020] group`}
            onClick={handleLinkClick}
          >
            <Home className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="text-xs sm:text-sm lg:text-base truncate">
              Dashboard
            </span>
          </Link>

          <Link
            to="/apm"
            className={`${
              isAppointmentActive || currentPath.includes("approval") || currentPath.includes("repair") || currentPath.includes("success") || currentPath.includes("approve")
                ? "bg-white text-[#E52020]"
                : "bg-[#E52020] text-white"
            } flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white hover:text-[#E52020] group`}
            onClick={handleLinkClick}
          >
            <Users className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="text-xs sm:text-sm lg:text-base truncate">
              ນັດໝາຍ
            </span>
          </Link>

          <Link
            to="/promotion"
            className={`${
              currentPath === "/promotion"
                ? "bg-white text-[#E52020]"
                : "bg-[#E52020] text-white"
            } flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white hover:text-[#E52020] group`}
            onClick={handleLinkClick}
          >
            <Gift className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="text-xs sm:text-sm lg:text-base truncate">
              ໂປຣໂມຊັ່ນ
            </span>
          </Link>

          <Link
            to="/calendar"
            className={`${
              currentPath === "/calendar"
                ? "bg-white text-[#E52020]"
                : "bg-[#E52020] text-white"
            } flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white hover:text-[#E52020] group`}
            onClick={handleLinkClick}
          >
            <MemoryStick className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="text-xs sm:text-sm lg:text-base truncate">
              ລາງວັນ
            </span>
          </Link>

          <Link
            to="/car-info"
            className={`${
              currentPath === "/car-info"
                ? "bg-white text-[#E52020]"
                : "bg-[#E52020] text-white"
            } flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white hover:text-[#E52020] group`}
            onClick={handleLinkClick}
          >
            <CarFront className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="text-xs sm:text-sm lg:text-base truncate">
              ຂໍ້ມູນລົດ
            </span>
          </Link>

          <Link
            to="/services"
            className={`${
              currentPath === "/services"
                ? "bg-white text-[#E52020]"
                : "bg-[#E52020] text-white"
            } flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white hover:text-[#E52020] group`}
            onClick={handleLinkClick}
          >
            <FontAwesomeIcon
              icon={faScrewdriverWrench}
              className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
            />
            <span className="text-xs sm:text-sm lg:text-base truncate">
              ບໍລິການ
            </span>
          </Link>

          <Link
            to="/manage-zones"
            className={`${
              currentPath === "/manage-zones"
                ? "bg-white text-[#E52020]"
                : "bg-[#E52020] text-white"
            } flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white hover:text-[#E52020] group`}
            onClick={handleLinkClick}
          >
            <ClockPlus className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="text-xs sm:text-sm lg:text-base truncate">
              ຈັດການໂຊນ/ໂວລາ
            </span>
          </Link>

          <Link
            to="/logout"
            className="flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white hover:text-[#E52020] group bg-[#E52020] text-white"
            onClick={handleLinkClick}
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="text-xs sm:text-sm lg:text-base truncate">
              ອອກຈາກລະບົບ
            </span>
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
