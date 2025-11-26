import StatCard from '../components/StatCard';
import PieChart from '../components/PieChart';
import AreaChart from '../components/AreaChart';
import { mockData } from '../data/mockData';

export default function Transactions() {
  const { transactionsData } = mockData;

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-600 mt-1">Monitor all payment activities and transaction history</p>
        </div>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
          Export Report
        </button>
      </div>

      {/* Transaction Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Transactions"
          value={transactionsData.stats.total.toLocaleString()}
        />
        <StatCard
          title="Transaction Volume"
          value={`$${(transactionsData.stats.volume / 1000).toFixed(0)}k`}
        />
        <StatCard
          title="Success Rate"
          value={`${transactionsData.stats.successRate}%`}
        />
        <StatCard
          title="Pending"
          value={transactionsData.stats.pending.toLocaleString()}
        />
      </div>

      {/* Transaction Volume and Payment Methods */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-gray-900">Transaction Volume</h2>
              <p className="text-sm text-gray-500 mt-1">Monthly transaction volume trends</p>
            </div>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>Last 7 months</option>
            </select>
          </div>
          <AreaChart data={transactionsData.volumeTrend} color="#3B82F6" />
          <div className="mt-4 flex justify-around border-t border-gray-100 pt-4">
            <div className="text-center">
              <p className="text-xl font-bold text-gray-900">${(transactionsData.stats.volume / 1000).toFixed(0)}k</p>
              <p className="text-xs text-gray-500">Current Month</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-gray-900">${((transactionsData.volumeTrend.reduce((a, b) => a + b.value, 0) / transactionsData.volumeTrend.length) / 1000).toFixed(0)}k</p>
              <p className="text-xs text-gray-500">Average</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-green-600">+19.3%</p>
              <p className="text-xs text-gray-500">Growth</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Payment Methods</h2>
          </div>
          <PieChart data={transactionsData.byMethod} />
          <div className="mt-4 space-y-2">
            {transactionsData.byMethod.map((method) => (
              <div key={method.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: method.color }}></div>
                  <span className="text-gray-600">{method.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-gray-900">{method.count}</span>
                  <span className="text-gray-500 ml-2">({method.value}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction Status */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="font-semibold text-gray-900 mb-4">Transaction Status</h2>
          <div className="space-y-4">
            {transactionsData.byStatus.map((status) => (
              <div key={status.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{status.name}</span>
                  <span className="text-sm font-semibold text-gray-900">{status.value}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div 
                    className="h-full rounded-full transition-all duration-300"
                    style={{ 
                      width: `${status.value}%`,
                      backgroundColor: status.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-xl font-bold text-green-600">{transactionsData.stats.successful}</p>
              <p className="text-xs text-gray-600">Success</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <p className="text-xl font-bold text-yellow-600">{transactionsData.stats.pending}</p>
              <p className="text-xs text-gray-600">Pending</p>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <p className="text-xl font-bold text-red-600">{transactionsData.stats.failed}</p>
              <p className="text-xs text-gray-600">Failed</p>
            </div>
          </div>
        </div>

        <div className="col-span-2 bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="font-semibold text-gray-900 mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600">Average Transaction</p>
              <p className="text-2xl font-bold text-purple-600">${(transactionsData.stats.volume / transactionsData.stats.total).toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">Per transaction</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Daily Average</p>
              <p className="text-2xl font-bold text-blue-600">{Math.round(transactionsData.stats.total / 30)}</p>
              <p className="text-xs text-gray-500 mt-1">Transactions per day</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-green-600">{transactionsData.stats.successRate}%</p>
              <p className="text-xs text-gray-500 mt-1">Successful transactions</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <p className="text-sm text-gray-600">Processing Time</p>
              <p className="text-2xl font-bold text-orange-600">2.3s</p>
              <p className="text-xs text-gray-500 mt-1">Average processing</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Recent Transactions</h2>
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Search by ID, user, or email..."
                className="border border-gray-200 rounded-lg px-4 py-2 text-sm w-80"
              />
              <select className="text-sm border border-gray-200 rounded-lg px-3 py-2">
                <option>All Status</option>
                <option>Completed</option>
                <option>Processing</option>
                <option>Failed</option>
              </select>
              <select className="text-sm border border-gray-200 rounded-lg px-3 py-2">
                <option>All Methods</option>
                <option>Credit Card</option>
                <option>Bank Transfer</option>
                <option>PayPal</option>
                <option>Crypto</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {transactionsData.recentTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{transaction.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{transaction.user}</div>
                    <div className="text-sm text-gray-500">{transaction.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{transaction.type}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                      {transaction.method}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    ${transaction.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${transaction.fee.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      transaction.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : transaction.status === 'processing'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{transaction.date}</div>
                    <div className="text-sm text-gray-500">{transaction.time}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-purple-600 hover:text-purple-900 mr-3">View</button>
                    <button className="text-gray-600 hover:text-gray-900">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {transactionsData.recentTransactions.length} of {transactionsData.stats.total} transactions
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
