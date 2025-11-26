import StatCard from '../components/StatCard';
import PieChart from '../components/PieChart';
import AreaChart from '../components/AreaChart';
import { mockData } from '../data/mockData';

export default function Customers() {
  const { customers } = mockData;

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
          <p className="text-gray-600 mt-1">Manage and track your customer base</p>
        </div>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
          + Add Customer
        </button>
      </div>

      {/* Customer Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Customers"
          value={customers.stats.total.toLocaleString()}
          growth={customers.stats.growth}
        />
        <StatCard
          title="Active Customers"
          value={customers.stats.active.toLocaleString()}
        />
        <StatCard
          title="New This Month"
          value={customers.stats.new.toLocaleString()}
        />
        <StatCard
          title="Active Rate"
          value={`${((customers.stats.active / customers.stats.total) * 100).toFixed(1)}%`}
        />
      </div>

      {/* Customer Segments and Growth */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Customer Segments</h2>
          </div>
          <PieChart data={customers.segments} />
          <div className="mt-4 space-y-2">
            {customers.segments.map((segment) => (
              <div key={segment.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }}></div>
                  <span className="text-gray-600">{segment.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-gray-900">{segment.count}</span>
                  <span className="text-gray-500 ml-2">({segment.value}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-2 bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-gray-900">Customer Growth</h2>
              <p className="text-sm text-gray-500 mt-1">Total customers over time</p>
            </div>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>Last 7 months</option>
            </select>
          </div>
          <AreaChart data={customers.growth} color="#8B5CF6" />
          <div className="mt-4 flex justify-around border-t border-gray-100 pt-4">
            <div className="text-center">
              <p className="text-xl font-bold text-gray-900">{customers.stats.total}</p>
              <p className="text-xs text-gray-500">Current Total</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-gray-900">+{customers.stats.new}</p>
              <p className="text-xs text-gray-500">This Month</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-green-600">+{customers.stats.growth}%</p>
              <p className="text-xs text-gray-500">Growth Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Retention */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold text-gray-900">Customer Retention</h2>
            <p className="text-sm text-gray-500 mt-1">Weekly retention rate</p>
          </div>
        </div>
        <AreaChart 
          data={customers.retention.map(d => ({ month: d.period, value: d.value }))} 
          color="#10B981" 
        />
      </div>

      {/* Customer List */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Customer List</h2>
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Search customers..."
                className="border border-gray-200 rounded-lg px-4 py-2 text-sm w-64"
              />
              <select className="text-sm border border-gray-200 rounded-lg px-3 py-2">
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
              <select className="text-sm border border-gray-200 rounded-lg px-3 py-2">
                <option>All Plans</option>
                <option>Premium</option>
                <option>Standard</option>
                <option>Basic</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Spending</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Active</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {customers.customerList.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-semibold">
                        {customer.avatar}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                        <div className="text-sm text-gray-500">{customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      customer.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      customer.plan === 'Premium' 
                        ? 'bg-purple-100 text-purple-800' 
                        : customer.plan === 'Standard'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {customer.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                    ${customer.spending.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {customer.orders}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {customer.joined}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {customer.lastActive}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-purple-600 hover:text-purple-900 mr-3">View</button>
                    <button className="text-gray-600 hover:text-gray-900">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {customers.customerList.length} of {customers.stats.total} customers
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
