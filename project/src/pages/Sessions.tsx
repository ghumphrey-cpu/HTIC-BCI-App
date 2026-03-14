import { Clock, TrendingUp, Zap } from 'lucide-react';
import { SessionGraph } from '../components/SessionGraph';
import { useFocusStore } from '../stores/useFocusStore';

function generateTimelineData() {
  return Array.from({ length: 60 }, () => Math.random() * 100);
}

export function Sessions() {
  const { currentSession } = useFocusStore();

  const mockFocusSession = {
    id: 'session-1',
    startTime: new Date(Date.now() - 1800000),
    endTime: new Date(),
    duration: 1800,
    mode: 'focus' as const,
    focusScore: 0.78,
    distractionEvents: 3,
    signalQuality: 0.85,
  };

  const mockResearchSession = {
    id: 'session-2',
    startTime: new Date(Date.now() - 3600000),
    endTime: new Date(),
    duration: 3600,
    mode: 'research' as const,
    focusScore: 0,
    distractionEvents: 0,
    signalQuality: 0.88,
    protocolName: 'Attention Study',
    trialsCompleted: 5,
  };

  const session = currentSession || mockFocusSession;
  const timelineData = generateTimelineData();

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  if (session.mode === 'focus') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-light text-gray-100 mb-2">Session Summary</h1>
          <p className="text-gray-500">
            {session.startTime.toLocaleDateString()} at {session.startTime.toLocaleTimeString()}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Clock className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-sm text-gray-500">Duration</span>
            </div>
            <div className="text-3xl font-light text-gray-200">{formatDuration(session.duration)}</div>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <TrendingUp className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-sm text-gray-500">Avg Focus Score</span>
            </div>
            <div className="text-3xl font-light text-gray-200">
              {(session.focusScore * 100).toFixed(0)}%
            </div>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Zap className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-sm text-gray-500">Distractions</span>
            </div>
            <div className="text-3xl font-light text-gray-200">{session.distractionEvents}</div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm mb-8">
          <h2 className="text-lg font-medium text-gray-200 mb-4">Focus Timeline</h2>
          <SessionGraph data={timelineData} height={150} color="#a855f7" />
          <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
            <span>Start</span>
            <span>End</span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-medium text-gray-200 mb-4">Session Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Session ID</span>
              <span className="text-gray-300">{session.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Mode</span>
              <span className="text-gray-300 capitalize">{session.mode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Signal Quality</span>
              <span className="text-gray-300">{(session.signalQuality * 100).toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Peak Focus</span>
              <span className="text-gray-300">{Math.max(...timelineData).toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Lowest Focus</span>
              <span className="text-gray-300">{Math.min(...timelineData).toFixed(0)}%</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-100 mb-2">Research Session Summary</h1>
        <p className="text-gray-500">
          {mockResearchSession.startTime.toLocaleDateString()} at{' '}
          {mockResearchSession.startTime.toLocaleTimeString()}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <div className="text-sm text-gray-500 mb-2">Protocol</div>
          <div className="text-xl font-medium text-gray-200">{mockResearchSession.protocolName}</div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <div className="text-sm text-gray-500 mb-2">Trials Completed</div>
          <div className="text-3xl font-light text-gray-200">{mockResearchSession.trialsCompleted}</div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <div className="text-sm text-gray-500 mb-2">Signal Quality</div>
          <div className="text-3xl font-light text-gray-200">
            {(mockResearchSession.signalQuality * 100).toFixed(0)}%
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
        <h2 className="text-lg font-medium text-gray-200 mb-4">Export Data</h2>
        <p className="text-gray-400 mb-6">
          Research session data is ready for export. Access the Export page to download the full
          dataset.
        </p>
        <button
          onClick={() => (window.location.href = '/export')}
          className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium transition-all hover:scale-105"
        >
          Go to Export Page
        </button>
      </div>
    </div>
  );
}
