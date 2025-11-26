import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  growth?: number;
  chart?: 'line' | 'area';
}

export default function StatCard({ title, value, growth, chart }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {growth !== undefined && (
            <div className={`flex items-center gap-1 mt-2 ${growth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {growth >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span className="text-sm font-medium">{Math.abs(growth)}%</span>
            </div>
          )}
        </div>
        {chart && (
          <div className="w-24 h-12">
            {chart === 'line' && (
              <svg viewBox="0 0 100 50" className="w-full h-full">
                <polyline
                  points="0,40 20,30 40,35 60,20 80,25 100,15"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="2"
                />
              </svg>
            )}
            {chart === 'area' && (
              <svg viewBox="0 0 100 50" className="w-full h-full">
                <path
                  d="M0,40 L20,30 L40,35 L60,20 L80,25 L100,15 L100,50 L0,50 Z"
                  fill="#10B981"
                  opacity="0.2"
                />
                <polyline
                  points="0,40 20,30 40,35 60,20 80,25 100,15"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                />
              </svg>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
