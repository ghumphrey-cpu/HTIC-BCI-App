import { useState, useEffect } from 'react';
import { Circle, Tag } from 'lucide-react';
import { EEGChart } from '../components/EEGChart';
import { SessionGraph } from '../components/SessionGraph';
import { useEEGStore } from '../stores/useEEGStore';

function generateMockData(length: number, min: number, max: number) {
  return Array.from({ length }, () => Math.random() * (max - min) + min);
}

export function Monitor() {
  const { isRecording, startRecording, stopRecording } = useEEGStore();
  const [rawData, setRawData] = useState({
    tp9: generateMockData(100, -100, 100),
    af7: generateMockData(100, -100, 100),
    af8: generateMockData(100, -100, 100),
    tp10: generateMockData(100, -100, 100),
  });
  const [filteredData, setFilteredData] = useState({
    alpha: generateMockData(100, 0, 50),
    beta: generateMockData(100, 0, 40),
    theta: generateMockData(100, 0, 30),
  });
  const [focusData, setFocusData] = useState(generateMockData(100, 0, 100));

  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      setRawData((prev) => ({
        tp9: [...prev.tp9.slice(1), Math.random() * 200 - 100],
        af7: [...prev.af7.slice(1), Math.random() * 200 - 100],
        af8: [...prev.af8.slice(1), Math.random() * 200 - 100],
        tp10: [...prev.tp10.slice(1), Math.random() * 200 - 100],
      }));
      setFilteredData((prev) => ({
        alpha: [...prev.alpha.slice(1), Math.random() * 50],
        beta: [...prev.beta.slice(1), Math.random() * 40],
        theta: [...prev.theta.slice(1), Math.random() * 30],
      }));
      setFocusData((prev) => [...prev.slice(1), Math.random() * 100]);
    }, 100);

    return () => clearInterval(interval);
  }, [isRecording]);

  const handleMarkEvent = () => {
    console.log('Event marked at:', new Date().toISOString());
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-100 mb-2">Live EEG Monitor</h1>
        <p className="text-gray-500">Real-time brain activity visualization and analysis</p>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all ${
              isRecording
                ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-105'
            }`}
          >
            <Circle className={`w-4 h-4 ${isRecording ? 'fill-current animate-pulse' : ''}`} />
            {isRecording ? 'Stop Recording' : 'Start Recording'}
          </button>

          {isRecording && (
            <button
              onClick={handleMarkEvent}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors"
            >
              <Tag className="w-4 h-4" />
              Mark Event
            </button>
          )}
        </div>

        {isRecording && (
          <div className="flex items-center gap-2 text-red-400">
            <Circle className="w-3 h-3 fill-current animate-pulse" />
            <span className="text-sm font-medium">Recording</span>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <EEGChart
          title="Raw EEG Channels"
          channels={[
            { name: 'TP9', data: rawData.tp9, color: '#a855f7' },
            { name: 'AF7', data: rawData.af7, color: '#ec4899' },
            { name: 'AF8', data: rawData.af8, color: '#06b6d4' },
            { name: 'TP10', data: rawData.tp10, color: '#10b981' },
          ]}
        />

        <EEGChart
          title="Filtered Frequency Bands"
          channels={[
            { name: 'Alpha (8-13 Hz)', data: filteredData.alpha, color: '#a855f7' },
            { name: 'Beta (13-30 Hz)', data: filteredData.beta, color: '#ec4899' },
            { name: 'Theta (4-8 Hz)', data: filteredData.theta, color: '#06b6d4' },
          ]}
        />

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-4 backdrop-blur-sm">
          <h3 className="text-sm font-medium text-gray-300 mb-4">Model Focus Score</h3>
          <SessionGraph data={focusData} height={120} color="#a855f7" />
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Current Score</div>
              <div className="text-xl font-medium text-purple-400">
                {focusData[focusData.length - 1].toFixed(0)}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Average</div>
              <div className="text-xl font-medium text-gray-300">
                {(focusData.reduce((a, b) => a + b, 0) / focusData.length).toFixed(0)}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Peak</div>
              <div className="text-xl font-medium text-gray-300">
                {Math.max(...focusData).toFixed(0)}%
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <h3 className="text-sm font-medium text-gray-400 mb-3">Research Notes</h3>
          <p className="text-sm text-gray-500">
            This monitor displays real-time EEG data from all channels. Use the Mark Event button
            to annotate specific moments during recording for later analysis. The focus score is
            calculated using a machine learning model trained on labeled EEG data.
          </p>
        </div>
      </div>
    </div>
  );
}
