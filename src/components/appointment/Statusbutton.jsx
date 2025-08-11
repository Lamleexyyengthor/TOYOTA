import { useLocation, useNavigate } from "react-router-dom";

const StatusButton = () => {
    const location = useLocation();
    const currentPath = location.pathname;

    const navigate = useNavigate();

    const handleButtonClick = (path) => {
        navigate(`/apm/${path}`);
    };

    return (
        <>
            {/* Status Buttons */}
            <div className=" flex flex-wrap gap-2 sm:gap-3 md:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
                <button
                    onClick={() => handleButtonClick("approval")}
                    className={`flex-1 flex items-center justify-center min-w-[120px] sm:min-w-[140px] md:min-w-[160px] lg:min-w-[180px] duration-200 h-12 sm:h-14 md:h-16 border-2 border-[#727272] px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 rounded-md font-medium transition-colors text-sm sm:text-base md:text-lg lg:text-xl cursor-pointer
                    ${currentPath.includes("/approval")
                            ? "bg-red-600 text-white border-red-600"
                            : "bg-white hover:bg-[#C9C4C3] hover:text-black hover:border-[#C9C4C3]"
                        }`}
                >
                    <span className="font-semibold ">ລໍອະນຸມັດ</span>

                </button>
                <button
                    onClick={() => handleButtonClick("repair")}
                    className={`flex-1 flex items-center justify-center min-w-[120px] sm:min-w-[140px] md:min-w-[160px] lg:min-w-[180px] duration-200 h-12 sm:h-14 md:h-16 border-2 border-[#727272] px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 rounded-md font-medium transition-colors text-sm sm:text-base md:text-lg lg:text-xl cursor-pointer
                    ${currentPath.includes("/repair")
                            ? "bg-red-600 text-white border-red-600"
                            : "bg-white hover:bg-[#C9C4C3] hover:text-black hover:border-[#C9C4C3]"
                        }`}
                >
                    <span className="font-semibold ">ສ້ອມແປງ</span>

                </button>
                <button
                    onClick={() => handleButtonClick("success")}
                    className={`flex-1 flex items-center justify-center min-w-[120px] sm:min-w-[140px] md:min-w-[160px] lg:min-w-[180px] duration-200 h-12 sm:h-14 md:h-16 border-2 border-[#727272] px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 rounded-md font-medium transition-colors text-sm sm:text-base md:text-lg lg:text-xl cursor-pointer
                    ${currentPath.includes("/success")
                            ? "bg-green-600 text-white border-green-600"
                            : "bg-white hover:bg-[#C9C4C3] hover:text-black hover:border-[#C9C4C3]"
                        }`}
                >
                    <span className="font-semibold ">ສຳເລັດ</span>

                </button>
                <button
                    onClick={() => handleButtonClick("approve")}
                    className={`flex-1 flex items-center justify-center min-w-[120px] sm:min-w-[140px] md:min-w-[160px] lg:min-w-[180px] duration-200 h-12 sm:h-14 md:h-16 border-2 border-[#727272] px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 rounded-md font-medium transition-colors text-sm sm:text-base md:text-lg lg:text-xl cursor-pointer
                    ${currentPath.includes("/approve")
                            ? "bg-red-600 text-white border-red-600"
                            : "bg-white hover:bg-[#C9C4C3] hover:text-black hover:border-[#C9C4C3]"
                        }`}
                >
                    <span className="font-semibold ">ຍົກເລີກການນັດໝາຍ</span>

                </button>
            </div>
        </>
    );
};

export default StatusButton;
