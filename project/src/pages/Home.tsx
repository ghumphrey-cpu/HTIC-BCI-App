import { useNavigate } from 'react-router-dom';
import { StatusCard } from '../components/StatusCard';
import { FocusOrb } from '../components/FocusOrb';
import { Cable, Target, Play } from 'lucide-react';
import { useEEGStore } from '../stores/useEEGStore';
import { useFocusStore } from '../stores/useFocusStore';

export function Home() {
  const navigate = useNavigate();
  const { device } = useEEGStore();
  const { calibration } = useFocusStore();

  const isConnected = device.status === 'connected';
  const isCalibrated = calibration.isCalibrated;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-light text-gray-100 mb-2">Focus</h1>
        <p className="text-gray-500">Neuroscience-powered focus application</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <StatusCard
          title="EEG Device"
          icon={Cable}
          status={isConnected ? 'success' : 'neutral'}
          onClick={() => navigate('/connect')}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span>Status:</span>
              <span className={isConnected ? 'text-purple-400' : 'text-gray-500'}>
                {device.status}
              </span>
            </div>
            {isConnected && (
              <>
                <div className="flex items-center justify-between">
                  <span>Battery:</span>
                  <span className="text-purple-400">{device.battery}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Signal Quality:</span>
                  <span className="text-purple-400">
                    {(device.signalQuality * 100).toFixed(0)}%
                  </span>
                </div>
              </>
            )}
          </div>
        </StatusCard>

        <StatusCard
          title="Calibration"
          icon={Target}
          status={isCalibrated ? 'success' : 'warning'}
          onClick={() => navigate('/calibration')}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span>Status:</span>
              <span className={isCalibrated ? 'text-purple-400' : 'text-yellow-400'}>
                {isCalibrated ? 'Complete' : 'Not calibrated'}
              </span>
            </div>
            {isCalibrated && calibration.completedAt && (
              <div className="flex items-center justify-between">
                <span>Completed:</span>
                <span className="text-purple-400">
                  {new Date(calibration.completedAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        </StatusCard>
      </div>

      <div className="flex flex-col items-center gap-8">
        <FocusOrb state="neutral" size="large" />

        <button
          onClick={() => navigate('/focus')}
          disabled={!isConnected || !isCalibrated}
          className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <Play className="w-5 h-5" />
          Start Focus Session
        </button>

        {(!isConnected || !isCalibrated) && (
          <p className="text-sm text-gray-500 text-center">
            {!isConnected && 'Connect your EEG device to get started'}
            {isConnected && !isCalibrated && 'Complete calibration to begin'}
          </p>
        )}
      </div>
    </div>
  );
}
