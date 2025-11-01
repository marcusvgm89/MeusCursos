import { DollarSign, ShoppingBag, FileText, Users } from 'lucide-react';
import StatCard from '../components/StatCard';
import SalesByCategory from '../components/SalesByCategory';
import EarningsRevenue from '../components/EarningsRevenue';
import RecentOrders from '../components/RecentOrders';

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Salary"
          value="34,945"
          change={1.56}
          icon={DollarSign}
          iconColor="bg-blue-500"
          chartData={[40, 60, 45, 70, 55, 80, 65, 90, 75, 85, 70, 95]}
          chartColor="#10b981"
        />
        <StatCard
          title="Total Income"
          value="$37,802"
          change={1.56}
          icon={DollarSign}
          iconColor="bg-blue-500"
          chartData={[50, 45, 60, 55, 65, 50, 70, 60, 75, 65, 80, 70]}
          chartColor="#f97316"
        />
        <StatCard
          title="Orders Paid"
          value="34,945"
          change={0.0}
          icon={ShoppingBag}
          iconColor="bg-blue-500"
          chartData={[60, 65, 60, 70, 65, 75, 70, 80, 75, 85, 80, 90]}
          chartColor="#6b7280"
        />
        <StatCard
          title="Total Visitor"
          value="34,945"
          change={1.56}
          icon={Users}
          iconColor="bg-blue-500"
          chartData={[45, 55, 50, 65, 60, 75, 70, 85, 80, 90, 85, 95]}
          chartColor="#10b981"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SalesByCategory />
        <div className="lg:col-span-2">
          <EarningsRevenue />
        </div>
      </div>

      <RecentOrders />
    </div>
  );
}
