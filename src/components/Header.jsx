import { Bell, Menu } from 'lucide-react';

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="bg-white shadow-sm w-full h-14 sm:h-16 md:h-18 lg:h-20 flex-shrink-0">
      <div className="h-full flex items-center justify-between px-3 sm:px-4 lg:px-6">
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 min-w-0">
          <button
            className="text-[#E52020] p-1 hover:bg-gray-100 rounded-lg transition-colors xl:hidden flex-shrink-0"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className='w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7' />
          </button>
          <h1 className="text-lg w-[500] sm:text-base md:text-lg lg:text-xl font-semibold text-gray-800 truncate">
            Dashboard
          </h1>
        </div>
        
        <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3 flex-shrink-0">
          {/* <div className='w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-gray-100 rounded-full flex items-center justify-center'>
            <Bell className='w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5'/>
          </div> */}
          <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-red-500 rounded-full"></div>
          <span className="hidden sm:block font-medium text-gray-700 text-xs sm:text-sm md:text-base truncate max-w-20 sm:max-w-32 lg:max-w-40 xl:max-w-none">
            Thadsaphone SHALLIO
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;