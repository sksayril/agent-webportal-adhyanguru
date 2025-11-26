import StatCard from '../components/StatCard';
import PieChart from '../components/PieChart';
import AreaChart from '../components/AreaChart';
import BarChart from '../components/BarChart';
import { mockData } from '../data/mockData';

export default function Reports() {
  const { reportsData } = mockData;

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sales Reports</h1>
          <p className="text-gray-600 mt-1">Comprehensive sales analytics and performance insights</p>
        </div>
        <div className="flex gap-3">
          <select className="border border-gray-200 rounded-lg px-4 py-2 text-sm">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>Last 90 days</option>
            <option>Last year</option>
          </select>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Download Report
          </button>
        </div>
      </div>

      {/* Sales Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Revenue"
          value={`$${(reportsData.salesMetrics.revenue / 1000).toFixed(0)}k`}
          growth={reportsData.salesMetrics.growth}
        />
        <StatCard
          title="Total Orders"
          value={reportsData.salesMetrics.orders.toLocaleString()}
        />
        <StatCard
          title="Average Order"
          value={`$${reportsData.salesMetrics.avgOrder}`}
        />
        <StatCard
          title="Growth Rate"
          value={`+${reportsData.salesMetrics.growth}%`}
        />
      </div>

      {/* Sales by Category and Regional Sales */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Sales by Category</h2>
          </div>
          <PieChart data={reportsData.salesByCategory} />
          <div className="mt-4 space-y-2">
            {reportsData.salesByCategory.map((category) => (
              <div key={category.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }}></div>
                  <span className="text-gray-600">{category.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-gray-900">${(category.revenue / 1000).toFixed(0)}k</span>
                  <span className="text-gray-500 ml-2">({category.value}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Regional Sales</h2>
          </div>
          <PieChart data={reportsData.regionalSales} />
          <div className="mt-4 space-y-2">
            {reportsData.regionalSales.map((region) => (
              <div key={region.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: region.color }}></div>
                  <span className="text-gray-600">{region.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{region.value}%</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600">Top Region</p>
            <p className="text-xl font-bold text-purple-600">North America</p>
            <p className="text-xs text-gray-500 mt-1">45% of total sales</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Customer Insights</h2>
          </div>
          <BarChart data={reportsData.customerInsights} />
          <div className="mt-4 grid grid-cols-2 gap-3">
            {reportsData.customerInsights.map((insight) => (
              <div key={insight.name} className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-500">{insight.name}</p>
                <p className="text-lg font-bold text-gray-900">{insight.value}{insight.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Sales Trend */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold text-gray-900">Monthly Sales Performance</h2>
            <p className="text-sm text-gray-500 mt-1">Revenue and order trends over time</p>
          </div>
          <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
            <option>Last 7 months</option>
          </select>
        </div>
        <AreaChart data={reportsData.monthlySales} color="#8B5CF6" />
        <div className="mt-4 flex justify-around border-t border-gray-100 pt-4">
          <div className="text-center">
            <p className="text-xl font-bold text-gray-900">${(reportsData.salesMetrics.revenue / 1000).toFixed(0)}k</p>
            <p className="text-xs text-gray-500">Current Month Revenue</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-gray-900">{reportsData.salesMetrics.orders}</p>
            <p className="text-xs text-gray-500">Total Orders</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-green-600">+{reportsData.salesMetrics.growth}%</p>
            <p className="text-xs text-gray-500">Revenue Growth</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-gray-900">${reportsData.salesMetrics.avgOrder}</p>
            <p className="text-xs text-gray-500">Avg Order Value</p>
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900">Top Performing Products</h2>
              <p className="text-sm text-gray-500 mt-1">Best selling products and their performance</p>
            </div>
            <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">View all products</button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Units Sold</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Growth</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reportsData.topProducts.map((product, index) => (
                <tr key={product.product} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-100 text-purple-600 font-bold text-sm">
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{product.product}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{product.sales.toLocaleString()} units</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-gray-900">${product.revenue.toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      product.growth > 0 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.growth > 0 ? '+' : ''}{product.growth}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-full rounded-full transition-all duration-300"
                        style={{ width: `${Math.abs(product.growth) * 4}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing top {reportsData.topProducts.length} products
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Growing</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Declining</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mt-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Revenue Goal</h3>
          <p className="text-3xl font-bold mb-2">${(reportsData.salesMetrics.revenue / 1000).toFixed(0)}k</p>
          <div className="w-full bg-purple-400 rounded-full h-2 mb-2">
            <div className="bg-white h-full rounded-full" style={{ width: '78%' }}></div>
          </div>
          <p className="text-sm opacity-90">78% of $1.6M monthly goal</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Orders Target</h3>
          <p className="text-3xl font-bold mb-2">{reportsData.salesMetrics.orders.toLocaleString()}</p>
          <div className="w-full bg-blue-400 rounded-full h-2 mb-2">
            <div className="bg-white h-full rounded-full" style={{ width: '83%' }}></div>
          </div>
          <p className="text-sm opacity-90">83% of 18,800 order goal</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Customer Growth</h3>
          <p className="text-3xl font-bold mb-2">+{reportsData.salesMetrics.growth}%</p>
          <div className="w-full bg-green-400 rounded-full h-2 mb-2">
            <div className="bg-white h-full rounded-full" style={{ width: '92%' }}></div>
          </div>
          <p className="text-sm opacity-90">92% of 20% growth target</p>
        </div>
      </div>
    </div>
  );
}
