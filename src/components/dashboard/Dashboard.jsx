import React from 'react';
import { Users, MapPin, Gift, Calendar, Car, Wrench, Clock, FileText } from 'lucide-react';

const Dashboard = () => {
  const statsData = [
    { icon: Users, label: 'ຄົນຂັບລົດທັງໝົດ', value: '1921' },
    { icon: MapPin, label: 'ນັດໝາຍ', value: '1420' },
    { icon: Gift, label: 'ໂປຮໂມຊັນ', value: '194' },
    { icon: Calendar, label: 'ຂໍ້ມູນວັນ', value: '3102' },
  ];

  const additionalStats = [
    { icon: Car, label: 'ລົດຂົນສົ່ງ', value: '1921' },
    { icon: Wrench, label: 'ບໍລິການ', value: '1420' },
    { icon: Clock, label: 'ອັດຕາໂມງ/ວອນ', value: '194' },
    { icon: FileText, label: 'ສັດເຊີໂຄ້ນ', value: '3102' },
  ];

  const tableData = [
    { brand: 'TOYOTA', driver: 'Mr A', phone: '020 9679 4376', license: 'ກມ 5444', date: '02/05/2025', time: '13:23' },
    { brand: 'TOYOTA', driver: 'Mr A', phone: '020 9679 4376', license: 'ກມ 5444', date: '02/05/2025', time: '13:23' },
  ];

  return (
    <div className="min-h-screen bg-white p-6">
      {/* First Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {statsData.map((stat, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <stat.icon className="w-10 h-10 text-red-500" strokeWidth={2} />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
            <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Second Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {additionalStats.map((stat, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <stat.icon className="w-10 h-10 text-red-500" strokeWidth={2} />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
            <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Circular Progress Chart */}
        <div className="bg-white">
          <h3 className="text-lg font-medium text-gray-700 mb-6">ກູ້ຂໍ້ມູນດໍລີ</h3>
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40 mb-6">
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 160 160">
                <circle
                  cx="80"
                  cy="80"
                  r="65"
                  stroke="#e5e7eb"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="65"
                  stroke="#ef4444"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray="408"
                  strokeDashoffset="408"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-gray-900">0%</span>
              </div>
            </div>
            <div className="text-center max-w-xs">
              <div className="text-sm text-red-500 leading-relaxed">ບໍ່ມີຂໍ້ມູນໃນ 6 ດຶ, ອາດຍ້ອນການເຊື່ອມຕໍ່ຂັດຂ້ອງ 0%</div>
            </div>
          </div>
        </div>

        {/* Area Chart */}
        <div className="bg-white">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-700">ສາວໄວ້ວາງແນວຄວາມເອື່ອຍຫ່ວງແບງ່</h3>
            <button className="px-4 py-2 text-sm bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors font-medium">
              ເລືອກ
            </button>
          </div>
          <div className="h-64 mb-4 relative">
            <svg viewBox="0 0 400 240" className="w-full h-full">
              {/* Y-axis labels */}
              <text x="15" y="25" className="text-xs fill-gray-500 font-medium">500</text>
              <text x="15" y="85" className="text-xs fill-gray-500 font-medium">300</text>
              <text x="15" y="145" className="text-xs fill-gray-500 font-medium">100</text>
              <text x="25" y="205" className="text-xs fill-gray-500 font-medium">0</text>
              
              {/* Grid lines */}
              <line x1="50" y1="30" x2="380" y2="30" stroke="#f3f4f6" strokeWidth="1"/>
              <line x1="50" y1="90" x2="380" y2="90" stroke="#f3f4f6" strokeWidth="1"/>
              <line x1="50" y1="150" x2="380" y2="150" stroke="#f3f4f6" strokeWidth="1"/>
              <line x1="50" y1="210" x2="380" y2="210" stroke="#f3f4f6" strokeWidth="1"/>
              
              {/* Area fill with multiple peaks */}
              <path 
                d="M 50,210 L 110,170 L 170,90 L 230,130 L 290,60 L 350,200 L 380,210 L 380,210 L 50,210 Z"
                fill="url(#areaGradient)"
                opacity="0.6"
              />
              
              {/* Line */}
              <path 
                d="M 50,210 L 110,170 L 170,90 L 230,130 L 290,60 L 350,200 L 380,210"
                stroke="#ef4444"
                strokeWidth="3"
                fill="none"
              />
              
              {/* Data points */}
              <circle cx="110" cy="170" r="4" fill="#ef4444"/>
              <circle cx="170" cy="90" r="4" fill="#ef4444"/>
              <circle cx="230" cy="130" r="4" fill="#ef4444"/>
              <circle cx="290" cy="60" r="4" fill="#ef4444"/>
              <circle cx="350" cy="200" r="4" fill="#ef4444"/>
              
              {/* Peak indicator line */}
              <line x1="290" y1="60" x2="290" y2="30" stroke="#374151" strokeWidth="2"/>
              <circle cx="290" cy="30" r="3" fill="#374151"/>
              
              {/* Gradient definition */}
              <defs>
                <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8"/>
                  <stop offset="50%" stopColor="#fca5a5" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#fecaca" stopOpacity="0.3"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="text-center text-base text-gray-500 font-medium">0 ກິນ</div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-700">ໜາວບົດຢ່າງສໍາລັບລູກຄ້າ</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                  ຍື່ນຫົວຂໍ້ກຍານພາຫະນະ
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                  ຊື່ລູກຄ້າ
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                  ເບີໂທລະສັບ
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                  ໃບປຸມລາດ
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                  ວັນທີ
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                  ເວລາ
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                        <Car className="w-5 h-5 text-gray-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{row.brand}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                    {row.driver}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {row.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                    {row.license}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {row.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {row.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;