import { Calendar, CalendarClock, Car, ChevronDown, Search } from "lucide-react";
import React from "react";

const Carinfo = () => {
  const vehicleData = [
    {
      brand: "TOYOTA",
      phone: "020 9679 4376",
      customer: "LTH001",
      customerCode: "55894",
      engineNumber: "ຫຫ5555",
      color: "ສີດຳ",
      tankNumber: "TNK456",
      number: "ກກ 5444",
      date: "02/05/2025",
      time: "13:23",
    },
    {
      brand: "TOYOTA",
      customer: "LTH002",
      phone: "020 9679 4377",
      customerCode: "55894", 
      engineNumber: "ຫຫ5555",
      color: "ສີດຳ",
      tankNumber: "TNK457",
      number: "ກກ 5444",
      date: "03/05/2025",
      time: "14:30",
    },
    {
      brand: "TOYOTA",
      customer: "LTH001",
      phone: "020 9679 4378",
      customerCode: "55894",
      engineNumber: "ຫຫ5555", 
      color: "ສີດຳ",
      tankNumber: "TNK458",
      number: "ກກ 5444",
      date: "04/05/2025",
      time: "15:45",
    },
    {
      brand: "TOYOTA",
      customer: "LTH001",
      phone: "020 9679 4378",
      customerCode: "55894",
      engineNumber: "ຫຫ5555", 
      color: "ສີດຳ",
      tankNumber: "TNK458",
      number: "ກກ 5444",
      date: "04/05/2025",
      time: "15:45",
    },
    {
      brand: "TOYOTA",
      customer: "LTH001",
      phone: "020 9679 4378",
      customerCode: "55894",
      engineNumber: "ຫຫ5555", 
      color: "ສີດຳ",
      tankNumber: "TNK458",
      number: "ກກ 5444",
      date: "04/05/2025",
      time: "15:45",
    },
    {
      brand: "TOYOTA",
      customer: "LTH001",
      phone: "020 9679 4378",
      customerCode: "55894",
      engineNumber: "ຫຫ5555", 
      color: "ສີດຳ",
      tankNumber: "TNK458",
      number: "ກກ 5444",
      date: "04/05/2025",
      time: "15:45",
    },
  ];

  return (
    <div className="bg-[#F1F1F1] min-h-screen p-2 sm:p-3 lg:p-4">
      <div className="max-w-full mx-auto">
        {/* Search and Filter Section */}
        <div className="mb-4 lg:mb-5">
          {/* Date Filters and Search - Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3 items-end">
            {/* Start Date */}
            <div className="flex items-center bg-[#E2E8F0] rounded-lg px-4 py-3 h-14">
              <CalendarClock className="w-5 h-5 flex-shrink-0" />
              <span className="ml-3 text-base font-medium flex-1 whitespace-nowrap">
                ວັນທີເລີ່ມ
              </span>
              <ChevronDown className="w-5 h-5 flex-shrink-0" />
            </div>

            {/* End Date */}
            <div className="flex items-center bg-[#E2E8F0] rounded-lg px-4 py-4 h-14">
              <CalendarClock className="w-5 h-5 flex-shrink-0" />
              <span className="ml-3 text-base font-medium flex-1 whitespace-nowrap">
                ວັນທີ່ສີ້ນສຸດ
              </span>
              <ChevronDown className="w-5 h-5 flex-shrink-0" />
            </div>

            {/* Search Input */}
            <div className="flex items-center bg-[#E2E8F0] rounded-lg px-4 py-4 h-14">
              <Search className="w-5 h-5 flex-shrink-0 text-gray-500" />
              <input
                type="text"
                className="ml-3 bg-transparent border-none outline-none text-base flex-1 min-w-0"
                placeholder="ຄົ້ນຫາ"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 h-14">
              <button className="bg-red-500 text-white px-4 py-3 rounded-lg text-base font-medium hover:bg-red-600 transition-colors flex-1 min-w-[70px]">
                ຄົ້ນຫາ
              </button>
              <button className="bg-green-500 text-white px-4 py-3 rounded-lg text-base font-medium hover:bg-green-600 transition-colors flex-1 min-w-[70px]">
                Export
              </button>
              <button className="bg-yellow-500 text-white px-4 py-3 rounded-lg text-base font-medium hover:bg-yellow-600 transition-colors flex-1 min-w-[70px]">
                Import
              </button>
              <button className="bg-blue-500 text-white px-4 py-3 rounded-lg text-base font-medium hover:bg-blue-600 transition-colors flex-1 min-w-[80px]">
                ເພີ່ມລົດ
              </button>
            </div>
          </div>
        </div>

        {/* Data Table Container */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Desktop Table (hidden on mobile and small tablets) */}
          <div className="hidden lg:block overflow-x-auto">
            {/* Table Header */}
            <div className="bg-[#E52020] text-white">
              <div className="grid grid-cols-7 gap-2 px-3 py-3 font-medium text-sm lg:text-xl">
                <div className="text-center">ລຸ້ນລົດ</div>
                <div className="text-center">ເບີໂທລູກຄ້າ</div>
                <div className="text-center">ລະຫັດລູກຄ້າ</div>
                <div className="text-center">ເລກຈັກ</div>
                <div className="text-center">ສີລົດ</div>
                <div className="text-center">ເລັກຖັງ</div>
                <div className="text-center">ປ້າຍທະບຽນ</div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-200">
              {vehicleData.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-7 gap-2 px-3 py-3 items-center hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                      <Car className="w-8 h-8 text-gray-600" />
                    </div>
                    <span className="font-medium text-xl">{item.brand}</span>
                  </div>
                  <div className="text-xl font-medium text-center">{item.phone}</div>
                  <div className="text-xl font-medium text-center">{item.customer}</div>
                  <div className="text-xl font-medium text-center">{item.customerCode}</div>
                  <div className="text-xl font-medium text-center">{item.color}</div>
                  <div className="text-xl font-medium text-center">{item.engineNumber}</div>
                  <div className="text-xl font-medium text-center">{item.number}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tablet Table (visible on medium screens) */}
          <div className="hidden md:block lg:hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#E52020] text-white">
                <tr>
                  <th className="px-2 py-2 text-left text-sm font-medium">ລົດ</th>
                  <th className="px-2 py-2 text-left text-sm font-medium">ລູກຄ້າ</th>
                  <th className="px-2 py-2 text-left text-sm font-medium">ເບີໂທ</th>
                  <th className="px-2 py-2 text-left text-sm font-medium">ປ້າຍ</th>
                  <th className="px-2 py-2 text-left text-sm font-medium">ວັນທີ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {vehicleData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <Car className="w-4 h-4 text-gray-600" />
                        </div>
                        <span className="font-medium text-sm">{item.brand}</span>
                      </div>
                    </td>
                    <td className="px-2 py-3 text-sm font-medium">{item.customer}</td>
                    <td className="px-2 py-3 text-sm font-medium">{item.phone}</td>
                    <td className="px-2 py-3 text-sm font-medium">{item.number}</td>
                    <td className="px-2 py-3 text-sm font-medium">{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Layout */}
          <div className="md:hidden divide-y divide-gray-200">
            {vehicleData.map((item, index) => (
              <div
                key={index}
                className="p-3 hover:bg-gray-50 transition-colors"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <Car className="text-gray-600 w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900">
                      {item.brand}
                    </h3>
                    <p className="text-gray-600 text-base">{item.customer}</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 gap-2">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 font-medium text-sm">ເບີໂທ:</span>
                    <span className="font-medium text-gray-900 text-sm">{item.phone}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 font-medium text-sm">ລະຫັດ:</span>
                    <span className="font-medium text-gray-900 text-sm">{item.customerCode}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 font-medium text-sm">ເລກຈັກ:</span>
                    <span className="font-medium text-gray-900 text-sm">{item.engineNumber}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 font-medium text-sm">ສີ:</span>
                    <span className="font-medium text-gray-900 text-sm">{item.color}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 font-medium text-sm">ປ້າຍ:</span>
                    <span className="font-medium text-gray-900 text-sm">{item.number}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 font-medium text-sm">ວັນທີ:</span>
                    <span className="font-medium text-gray-900 text-sm">{item.date}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 font-medium text-sm">ເວລາ:</span>
                    <span className="font-medium text-gray-900 text-sm">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carinfo;