import { Download, FileJson, FileSpreadsheet, Activity } from 'lucide-react';
import { useRecordingStore } from '../stores/useRecordingStore';

export function Export() {
  const { sessions, exportSession } = useRecordingStore();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-100 mb-2">Data Export</h1>
        <p className="text-gray-500">Export recorded session data for analysis</p>
      </div>

      <div className="rounded-xl border border-gray-800 bg-gray-900/30 backdrop-blur-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left p-4 text-sm font-medium text-gray-400">Date & Time</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Duration</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Mode</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Signal Quality</th>
                <th className="text-left p-4 text-sm font-medium text-gray-400">Data Size</th>
                <th className="text-right p-4 text-sm font-medium text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session) => (
                <tr key={session.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                  <td className="p-4">
                    <div className="text-gray-200">{formatDate(session.date)}</div>
                    {session.protocolName && (
                      <div className="text-xs text-gray-500 mt-1">{session.protocolName}</div>
                    )}
                  </td>
                  <td className="p-4 text-gray-300">{formatDuration(session.duration)}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-400 border border-purple-500/30">
                      {session.mode}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden max-w-[100px]">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                          style={{ width: `${session.signalQuality * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-400">{(session.signalQuality * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-400">{session.dataSize}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => exportSession(session.id, 'raw')}
                        className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors group"
                        title="Export Raw EEG"
                      >
                        <Activity className="w-4 h-4 text-gray-400 group-hover:text-purple-400" />
                      </button>
                      <button
                        onClick={() => exportSession(session.id, 'processed')}
                        className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors group"
                        title="Export Processed Data"
                      >
                        <Download className="w-4 h-4 text-gray-400 group-hover:text-purple-400" />
                      </button>
                      <button
                        onClick={() => exportSession(session.id, 'csv')}
                        className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors group"
                        title="Export CSV"
                      >
                        <FileSpreadsheet className="w-4 h-4 text-gray-400 group-hover:text-purple-400" />
                      </button>
                      <button
                        onClick={() => exportSession(session.id, 'json')}
                        className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors group"
                        title="Export JSON"
                      >
                        <FileJson className="w-4 h-4 text-gray-400 group-hover:text-purple-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-medium text-gray-200">Raw EEG Data</h3>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Unprocessed EEG signals from all channels. Suitable for custom analysis and processing
            pipelines.
          </p>
          <div className="text-xs text-gray-500">Format: Binary (.edf or .fif)</div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <Download className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-medium text-gray-200">Processed Data</h3>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Filtered and artifact-removed EEG data with computed features and focus scores.
          </p>
          <div className="text-xs text-gray-500">Format: HDF5 or NumPy</div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <FileSpreadsheet className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-medium text-gray-200">CSV Export</h3>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Tabular data format for easy import into spreadsheets and statistical software.
          </p>
          <div className="text-xs text-gray-500">Format: .csv</div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <FileJson className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-medium text-gray-200">JSON Export</h3>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Structured data with metadata, events, and annotations for programmatic access.
          </p>
          <div className="text-xs text-gray-500">Format: .json</div>
        </div>
      </div>
    </div>
  );
}
