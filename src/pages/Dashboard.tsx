import StatCard from '../components/StatCard';
import PieChart from '../components/PieChart';
import AreaChart from '../components/AreaChart';
import BarChart from '../components/BarChart';
import TransactionList from '../components/TransactionList';
import { mockData } from '../data/mockData';

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <StatCard
          title="Revenue"
          value={`$${mockData.revenue.current}k`}
          growth={mockData.revenue.growth}
        />
        <StatCard
          title="Expenses"
          value={`$${mockData.expenses.current}k`}
        />
        <StatCard
          title="Profit"
          value={`$${mockData.profit.current}k`}
          growth={mockData.profit.growth}
          chart="line"
        />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Revenue</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>Monthly</option>
            </select>
          </div>
          <PieChart data={mockData.revenue.categories} />
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Expenses</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>Monthly</option>
            </select>
          </div>
          <PieChart data={mockData.expenses.categories} />
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Profit</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>Monthly</option>
            </select>
          </div>
          <AreaChart data={mockData.profit.chartData} color="#3B82F6" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Marketing</h2>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-2xl font-bold text-gray-900">{mockData.marketing.leads}</p>
              <p className="text-xs text-gray-500">Leads</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{mockData.marketing.signups}</p>
              <p className="text-xs text-gray-500">Sign-ups</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{mockData.marketing.conversion}%</p>
              <p className="text-xs text-gray-500">Conversion</p>
            </div>
          </div>
          <AreaChart data={mockData.marketing.chartData.map(d => ({ month: d.period, value: d.value }))} color="#10B981" />
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Reports</h2>
          </div>
          <BarChart data={mockData.reports} />
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Transactions</h2>
          </div>
          <TransactionList transactions={mockData.transactions} />
        </div>
      </div>
    </div>
  );
}
