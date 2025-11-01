import { TrendingUp, TrendingDown } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  iconColor: string;
  chartData?: number[];
  chartColor?: string;
}

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor,
  chartData,
  chartColor
}: StatCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-[#1a1f2e] border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 ${iconColor} rounded-lg flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex items-center gap-1">
          {isPositive ? (
            <TrendingUp className="w-4 h-4 text-green-500" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-500" />
          )}
          <span className={`text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {change}%
          </span>
        </div>
      </div>

      <div>
        <div className="text-gray-400 text-sm mb-1">{title}</div>
        <div className="text-white text-2xl font-bold">{value}</div>
      </div>

      {chartData && (
        <div className="mt-4 h-16 flex items-end gap-1">
          {chartData.map((height, i) => (
            <div
              key={i}
              className="flex-1 rounded-t"
              style={{
                height: `${height}%`,
                backgroundColor: chartColor || '#10b981'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
