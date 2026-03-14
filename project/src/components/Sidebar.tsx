import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Cable,
  Target,
  Focus,
  Activity,
  FlaskConical,
  Clock,
  Download,
  Settings,
} from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/connect', icon: Cable, label: 'Connect' },
  { path: '/calibration', icon: Target, label: 'Calibration' },
  { path: '/focus', icon: Focus, label: 'Focus' },
  { path: '/monitor', icon: Activity, label: 'Monitor' },
  { path: '/experiment', icon: FlaskConical, label: 'Experiment' },
  { path: '/sessions', icon: Clock, label: 'Sessions' },
  { path: '/export', icon: Download, label: 'Export' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="fixed left-0 top-0 h-screen w-20 border-r border-gray-800 bg-gray-950/80 backdrop-blur-sm flex flex-col items-center py-8 gap-6">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
        <Focus className="w-6 h-6 text-white" />
      </div>

      <div className="flex-1 flex flex-col gap-2 w-full px-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`w-full aspect-square rounded-xl flex items-center justify-center transition-all group relative ${
                isActive
                  ? 'bg-purple-500/20 text-purple-400'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <div className="absolute left-full ml-4 px-3 py-1.5 rounded-lg bg-gray-800 text-white text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {item.label}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
