interface AreaChartProps {
  data: Array<{ month: string; value: number }>;
  color?: string;
}

export default function AreaChart({ data, color = '#3B82F6' }: AreaChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;

  const width = 100;
  const height = 60;
  const padding = 5;

  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * (width - 2 * padding) + padding;
    const y = height - padding - ((item.value - minValue) / range) * (height - 2 * padding);
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <div className="w-full h-48">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill="url(#areaGradient)" />
        <polyline points={points} fill="none" stroke={color} strokeWidth="0.5" />
      </svg>
      <div className="flex justify-between mt-2 px-2">
        {data.map((item, index) => (
          <span key={index} className="text-xs text-gray-500">{item.month}</span>
        ))}
      </div>
    </div>
  );
}
