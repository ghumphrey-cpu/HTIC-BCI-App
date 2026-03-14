import { ReactNode } from 'react';
import { Video as LucideIcon } from 'lucide-react';

interface StatusCardProps {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  status?: 'success' | 'warning' | 'error' | 'neutral';
  onClick?: () => void;
}

const statusColors = {
  success: 'border-purple-500/30 bg-purple-500/5',
  warning: 'border-yellow-500/30 bg-yellow-500/5',
  error: 'border-red-500/30 bg-red-500/5',
  neutral: 'border-gray-700/50 bg-gray-800/30',
};

export function StatusCard({ title, icon: Icon, children, status = 'neutral', onClick }: StatusCardProps) {
  return (
    <div
      className={`rounded-2xl border backdrop-blur-sm transition-all hover:border-purple-500/50 ${statusColors[status]} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-purple-500/10">
            <Icon className="w-5 h-5 text-purple-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-200">{title}</h3>
        </div>
        <div className="text-gray-400">{children}</div>
      </div>
    </div>
  );
}
