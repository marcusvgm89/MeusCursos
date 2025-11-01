import { MoreHorizontal } from 'lucide-react';

export default function SalesByCategory() {
  const categories = [
    { name: 'Men Fashion', value: 7432, percentage: 30, color: '#10b981' },
    { name: 'Womens', value: 4285, percentage: 25, color: '#3b82f6' },
    { name: 'Fat Kid', value: 3162, percentage: 20, color: '#a78bfa' },
    { name: 'Accessory', value: 2841, percentage: 15, color: '#f59e0b' },
    { name: 'Sport shoes', value: 1892, percentage: 10, color: '#f97316' },
  ];

  const total = categories.reduce((sum, cat) => sum + cat.value, 0);

  return (
    <div className="bg-[#1a1f2e] border border-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold text-lg">Sale by category</h3>
        <button className="text-gray-400 hover:text-white">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="text-gray-400 text-sm mb-2">Total (May 20, 2023)</div>

      <div className="flex items-center justify-center my-8">
        <div className="relative w-64 h-64">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {categories.map((category, i) => {
              const previousPercentage = categories
                .slice(0, i)
                .reduce((sum, cat) => sum + cat.percentage, 0);
              const circumference = 2 * Math.PI * 40;
              const offset = circumference * (1 - category.percentage / 100);
              const rotation = (previousPercentage / 100) * 360;

              return (
                <circle
                  key={category.name}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={category.color}
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  style={{
                    transformOrigin: '50% 50%',
                    transform: `rotate(${rotation}deg)`
                  }}
                />
              );
            })}
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-white text-2xl font-bold">${total.toLocaleString()}</div>
            <div className="flex items-center gap-1 text-green-500 text-sm">
              <span>↗</span>
              <span>0.56%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        {categories.map((category) => (
          <div key={category.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: category.color }}
            />
            <span className="text-gray-400 text-sm">{category.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
