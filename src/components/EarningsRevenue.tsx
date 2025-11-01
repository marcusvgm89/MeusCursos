import { MoreHorizontal } from 'lucide-react';

export default function EarningsRevenue() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
  const revenueData = [45, 65, 50, 70, 85, 60, 75, 50, 70, 80, 55, 90];
  const ordersData = [35, 55, 40, 60, 75, 50, 65, 40, 60, 70, 45, 80];

  const maxValue = Math.max(...revenueData, ...ordersData);

  return (
    <div className="bg-[#1a1f2e] border border-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold text-lg">Earnings revenue</h3>
        <button className="text-gray-400 hover:text-white">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-8 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-gray-400 text-sm">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white text-2xl font-bold">$37,802</span>
            <span className="text-green-500 text-sm">↗ 0.56%</span>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
            <span className="text-gray-400 text-sm">Orders</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white text-2xl font-bold">$28,305</span>
            <span className="text-green-500 text-sm">↗ 0.56%</span>
          </div>
        </div>
      </div>

      <div className="h-64 flex items-end justify-between gap-1">
        {months.map((month, i) => {
          const revenueHeight = (revenueData[i] / maxValue) * 100;
          const ordersHeight = (ordersData[i] / maxValue) * 100;

          return (
            <div key={month} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end justify-center gap-1" style={{ height: '220px' }}>
                <div
                  className="w-2 bg-blue-500 rounded-t"
                  style={{ height: `${revenueHeight}%` }}
                />
                <div
                  className="w-2 bg-gray-600 rounded-t"
                  style={{ height: `${ordersHeight}%` }}
                />
              </div>
              <span className="text-gray-500 text-xs">{month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
