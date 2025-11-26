import StatCard from '../components/StatCard';
import PieChart from '../components/PieChart';
import AreaChart from '../components/AreaChart';
import BarChart from '../components/BarChart';
import { mockData } from '../data/mockData';

export default function Analytics() {
  const { analytics } = mockData;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Analytics Overview</h1>
        <p className="text-gray-600 mt-1">Track your performance metrics and user engagement</p>
      </div>

      {/* User Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Users"
          value={analytics.userMetrics.totalUsers.toLocaleString()}
          growth={analytics.userMetrics.userGrowth}
        />
        <StatCard
          title="Active Users"
          value={analytics.userMetrics.activeUsers.toLocaleString()}
        />
        <StatCard
          title="New Users"
          value={analytics.userMetrics.newUsers.toLocaleString()}
        />
        <StatCard
          title="Engagement Rate"
          value={`${analytics.userMetrics.engagementRate}%`}
        />
      </div>

      {/* Traffic Sources and Device Breakdown */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Traffic Sources</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <PieChart data={analytics.trafficSources} />
          <div className="mt-4 space-y-2">
            {analytics.trafficSources.map((source) => (
              <div key={source.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }}></div>
                  <span className="text-gray-600">{source.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{source.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Device Breakdown</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>This month</option>
            </select>
          </div>
          <PieChart data={analytics.deviceBreakdown} />
          <div className="mt-4 space-y-2">
            {analytics.deviceBreakdown.map((device) => (
              <div key={device.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: device.color }}></div>
                  <span className="text-gray-600">{device.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{device.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Session Duration</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>This week</option>
            </select>
          </div>
          <AreaChart 
            data={analytics.sessionDuration.map(d => ({ month: d.period, value: d.value }))} 
            color="#8B5CF6" 
          />
          <div className="mt-4 text-center">
            <p className="text-2xl font-bold text-gray-900">165s</p>
            <p className="text-xs text-gray-500">Average Duration</p>
          </div>
        </div>
      </div>

      {/* Page Views Trend */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-gray-900">Page Views</h2>
              <p className="text-sm text-gray-500 mt-1">Monthly page view trends</p>
            </div>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>Last 7 months</option>
            </select>
          </div>
          <AreaChart data={analytics.pageViews} color="#3B82F6" />
          <div className="mt-4 flex justify-around border-t border-gray-100 pt-4">
            <div className="text-center">
              <p className="text-xl font-bold text-gray-900">72K</p>
              <p className="text-xs text-gray-500">Current Month</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-gray-900">57.3K</p>
              <p className="text-xs text-gray-500">Average</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-green-600">+25.7%</p>
              <p className="text-xs text-gray-500">Growth</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-gray-900">Performance Metrics</h2>
              <p className="text-sm text-gray-500 mt-1">Website performance indicators</p>
            </div>
          </div>
          <BarChart data={analytics.performanceMetrics} />
          <div className="mt-4 grid grid-cols-2 gap-3">
            {analytics.performanceMetrics.map((metric) => (
              <div key={metric.name} className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-500">{metric.name}</p>
                <p className="text-lg font-bold text-gray-900">{metric.value}{metric.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Pages and Conversion Funnel */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Top Pages</h2>
            <button className="text-sm text-purple-600 hover:text-purple-700">View all</button>
          </div>
          <div className="space-y-3">
            {analytics.topPages.map((page) => (
              <div key={page.page} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{page.page}</p>
                  <p className="text-sm text-gray-500">{page.views.toLocaleString()} views</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{page.bounce}%</p>
                  <p className="text-xs text-gray-500">Bounce</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Conversion Funnel</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1">
              <option>This month</option>
            </select>
          </div>
          <div className="space-y-3">
            {analytics.conversionFunnel.map((stage, index) => (
              <div key={stage.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{stage.name}</span>
                  <span className="text-sm text-gray-500">{stage.count.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 relative overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-300"
                    style={{ 
                      width: `${stage.value}%`,
                      backgroundColor: stage.color
                    }}
                  >
                    <span className="absolute right-2 top-0 text-xs font-semibold text-white">
                      {stage.value}%
                    </span>
                  </div>
                </div>
                {index < analytics.conversionFunnel.length - 1 && (
                  <div className="text-center text-xs text-gray-400 my-1">↓</div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600">Conversion Rate</p>
            <p className="text-2xl font-bold text-purple-600">28%</p>
            <p className="text-xs text-gray-500 mt-1">3,487 total conversions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
