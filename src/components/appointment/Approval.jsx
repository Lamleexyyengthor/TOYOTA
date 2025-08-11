import { Calendar, CalendarClock, Car, ChevronDown, Search } from "lucide-react";
import React from "react";

const Approval = () => {
  const vehicleData = [
    {
      brand: "TOYOTA",
      customer: "Mr A",
      phone: "020 9679 4376",
      number: "ກງ 5444",
      date: "02/05/2025",
      time: "13:23",
    },
    {
      brand: "TOYOTA",
      customer: "Mr B",
      phone: "020 9679 4377",
      number: "ກງ 5445",
      date: "03/05/2025",
      time: "14:30",
    },
    {
      brand: "TOYOTA",
      customer: "Mr B",
      phone: "020 9679 4377",
      number: "ກງ 5445",
      date: "03/05/2025",
      time: "14:30",
    },
    {
      brand: "TOYOTA",
      customer: "Mr B",
      phone: "020 9679 4377",
      number: "ກງ 5445",
      date: "03/05/2025",
      time: "14:30",
    },
    {
      brand: "TOYOTA",
      customer: "Mr B",
      phone: "020 9679 4377",
      number: "ກງ 5445",
      date: "03/05/2025",
      time: "14:30",
    },
    {
      brand: "TOYOTA",
      customer: "Mr B",
      phone: "020 9679 4377",
      number: "ກງ 5445",
      date: "03/05/2025",
      time: "14:30",
    },
  ];
  return (
    <div className=" bg-[#F1F1F1] min-h-screen p-2 sm:p-2 lg:p-4">
      <div className=" ax-w-7xl mx-auto">
        {/* Data Table */}
        <div className="flex items-end justify-between gap-5 mr-35 mb-8">
          <div className=" flex items-center bg-[#E2E8F0] w-[258px] h-[55px] gap-2 justify-between">
            <div className="   items-center justify-start ml-7 flex gap-2 ">
              <CalendarClock className="w-[24px] h-[24px]"/>
              <p className="text-xl">ວັນທີປເລີມ</p>
            </div>
            <div className="w-[9px] h-[16px] mr-8">
              <ChevronDown/>
            </div>
          </div>
          <div className=" flex items-center w-[258px] bg-[#E2E8F0] h-[55px]  gap-2 justify-between">
            <div className="justify-start mr-5  flex items-center gap-2 pl-4">
              <CalendarClock />
              <p className="text-xl">ວັນທີ່ສີ້ນສຸດ</p>
            </div>
            <div className="content-center w-[9px] h-[16px] mr-8">
              <ChevronDown/>
            </div>
          </div>
          <div className="flex bg-[#E2E8F0] items-center w-[258px] h-[55px] gap-4">
            <Search className=" w-[24px] h-[24px] pl-1"/>
            <input type="text"
              className=" flex text-xl border-none outline-none items-center w-[200px] h-[55px] gap-2 justify-between"
              placeholder="ຄົ້ນຫາ"
            />
          </div>
          <div className="flex items-center gap-5">
            <button className="bg-red-500 w-[107px] h-[49px] text-white px-6 py-2 rounded-2xl">
              ຄົ້ນຫາ
            </button>
            <button className="bg-green-500 w-[107px] h-[49px] text-white px-6 py-2 rounded-2xl">
              Export
            </button>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm overflow-hidden w-full">
          {/* Desktop/Tablet Table Header (hidden on mobile) */}
          <div className="hidden md:block  w-full h-12 md:h-14 lg:h-16 bg-[#E52020] text-white">
            <div className="grid grid-cols-6 gap-2 md:gap-4 px-3 md:px-4 lg:px-6 py-3 md:py-4 font-medium text-sm md:text-base lg:text-lg">
              <div className="flex justify-center items-center">
                ຂໍ້ມູນຜູ້ນັດໝາຍ
              </div>
              <div className="flex justify-center items-center">ຊື່ລູກຄ້າ</div>
              <div className="flex justify-center items-center">
                ເບີໂທລູກຄ້າ
              </div>
              <div className="flex justify-center items-center">ປ້າຍທະບຽນ</div>
              <div className="flex justify-center items-center">ວັນທີ</div>
              <div className="flex justify-center items-center">ເວລາ</div>
            </div>
          </div>

          {/* Desktop/Tablet Table Body (hidden on mobile) */}
          <div className="hidden md:block divide-y divide-gray-200">
            {vehicleData.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-6 gap-2 md:gap-4 px-3 md:px-4 lg:px-6 py-3 md:py-4 lg:py-5 items-center hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <div className=" flex flex-col w-[65px]   gap-3">
                    <button className="border bg-red-500 text-white h-[30px] rounded-xl">ປະຕິເສດ</button>
                    <button className="border bg-green-500 text-white h-[30px] rounded-xl">ອະນຸມັດ</button>
                  </div>
                  <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <Car className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-gray-600" />
                  </div>
                  <span className="font-medium text-xs md:text-sm lg:text-base">
                    {item.brand}
                  </span>
                </div>
                <div className="text-xs md:text-sm lg:text-base font-medium flex justify-center items-center">
                  {item.customer}
                </div>
                <div className="text-xs md:text-sm lg:text-base font-medium flex justify-center items-center">
                  {item.phone}
                </div>
                <div className="text-xs md:text-sm lg:text-base font-medium flex justify-center items-center">
                  {item.number}
                </div>
                <div className="text-xs md:text-sm lg:text-base font-medium flex justify-center items-center">
                  {item.date}
                </div>
                <div className="text-xs md:text-sm lg:text-base font-medium flex justify-center items-center">
                  {item.time}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Card Layout (visible only on mobile) */}
          <div className="md:hidden divide-y divide-gray-200">
            {vehicleData.map((item, index) => (
              <div
                key={index}
                className="p-4 hover:bg-gray-50 transition-colors"
              >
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
                <div className="grid grid-cols-1 gap-2 text-base">
                  <div className="flex justify-between py-1">
                    <span className="text-gray-500 font-medium">ໂທ:</span>
                    <span className="font-medium text-gray-900">
                      {item.phone}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-gray-500 font-medium">ປ້າຍ:</span>
                    <span className="font-medium text-gray-900">
                      {item.number}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-gray-500 font-medium">ວັນທີ:</span>
                    <span className="font-medium text-gray-900">
                      {item.date}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-gray-500 font-medium">ເວລາ:</span>
                    <span className="font-medium text-gray-900">
                      {item.time}
                    </span>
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

export default Approval;
