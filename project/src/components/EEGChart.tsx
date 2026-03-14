import { SessionGraph } from './SessionGraph';

interface EEGChartProps {
  title: string;
  channels: {
    name: string;
    data: number[];
    color: string;
  }[];
}

export function EEGChart({ title, channels }: EEGChartProps) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-4 backdrop-blur-sm">
      <h3 className="text-sm font-medium text-gray-300 mb-4">{title}</h3>
      <div className="space-y-4">
        {channels.map((channel) => (
          <div key={channel.name}>
            <SessionGraph
              data={channel.data}
              height={60}
              color={channel.color}
              label={channel.name}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
