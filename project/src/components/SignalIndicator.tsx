interface SignalIndicatorProps {
  label: string;
  quality: number;
}

export function SignalIndicator({ label, quality }: SignalIndicatorProps) {
  const bars = [0.25, 0.5, 0.75, 1.0];

  const getBarColor = (threshold: number) => {
    if (quality >= threshold) {
      if (quality >= 0.7) return 'bg-purple-500';
      if (quality >= 0.4) return 'bg-yellow-500';
      return 'bg-red-500';
    }
    return 'bg-gray-700';
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-end gap-1 h-8">
        {bars.map((threshold, i) => (
          <div
            key={i}
            className={`w-2 rounded-sm transition-all ${getBarColor(threshold)}`}
            style={{ height: `${(i + 1) * 25}%` }}
          />
        ))}
      </div>
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}
