interface SessionGraphProps {
  data: number[];
  height?: number;
  color?: string;
  label?: string;
}

export function SessionGraph({ data, height = 100, color = '#a855f7', label }: SessionGraphProps) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = ((max - value) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="w-full">
      {label && <div className="text-sm text-gray-400 mb-2">{label}</div>}
      <svg
        viewBox="0 0 100 100"
        className="w-full border border-gray-800 rounded-lg bg-gray-900/50"
        style={{ height: `${height}px` }}
        preserveAspectRatio="none"
      >
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={`0,100 ${points} 100,100`}
          fill={`${color}20`}
          stroke="none"
        />
      </svg>
    </div>
  );
}
