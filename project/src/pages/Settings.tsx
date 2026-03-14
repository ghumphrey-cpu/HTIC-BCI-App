import { useState } from 'react';
import { Moon, Sun, RefreshCw, Bug } from 'lucide-react';
import { useFocusStore } from '../stores/useFocusStore';

export function Settings() {
  const { setCalibrationStep } = useFocusStore();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [timerPreset, setTimerPreset] = useState('25');
  const [debugMode, setDebugMode] = useState(false);
  const [modelVersion, setModelVersion] = useState('v1.2.0');

  const handleRecalibrate = () => {
    setCalibrationStep('relaxation');
    window.location.href = '/calibration';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-100 mb-2">Settings</h1>
        <p className="text-gray-500">Customize your focus application</p>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-medium text-gray-200 mb-6">Appearance</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-gray-300 mb-1">Theme</div>
                <div className="text-sm text-gray-500">Choose your preferred color scheme</div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-3 rounded-lg transition-all ${
                    theme === 'dark'
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      : 'bg-gray-800 text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <Moon className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setTheme('light')}
                  className={`p-3 rounded-lg transition-all ${
                    theme === 'light'
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      : 'bg-gray-800 text-gray-500 hover:text-gray-300'
                  }`}
                  disabled
                >
                  <Sun className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-medium text-gray-200 mb-6">Focus Sessions</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">Default Timer Duration</label>
              <select
                value={timerPreset}
                onChange={(e) => setTimerPreset(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:border-purple-500 transition-colors"
              >
                <option value="15">15 minutes</option>
                <option value="25">25 minutes (Pomodoro)</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
                <option value="90">90 minutes</option>
              </select>
            </div>

            <div className="pt-4 border-t border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-gray-300 mb-1">Recalibrate</div>
                  <div className="text-sm text-gray-500">Reset your baseline measurements</div>
                </div>
                <button
                  onClick={handleRecalibrate}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Start Calibration
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-medium text-gray-200 mb-6">Model & Performance</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">Focus Model Version</label>
              <select
                value={modelVersion}
                onChange={(e) => setModelVersion(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:border-purple-500 transition-colors"
              >
                <option value="v1.0.0">v1.0.0 (Stable)</option>
                <option value="v1.1.0">v1.1.0</option>
                <option value="v1.2.0">v1.2.0 (Latest)</option>
                <option value="v2.0.0-beta">v2.0.0-beta (Experimental)</option>
              </select>
              <div className="mt-2 text-xs text-gray-500">
                Newer versions may provide more accurate focus detection but require recalibration
              </div>
            </div>

            <div className="pt-4 border-t border-gray-800">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-300 mb-1">Debug Mode</div>
                  <div className="text-sm text-gray-500">Show technical information and logs</div>
                </div>
                <button
                  onClick={() => setDebugMode(!debugMode)}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    debugMode ? 'bg-purple-500' : 'bg-gray-700'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      debugMode ? 'translate-x-6' : ''
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-medium text-gray-200 mb-6">About</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Application Version</span>
              <span className="text-gray-300">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Build</span>
              <span className="text-gray-300">2026.03.14</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Model Framework</span>
              <span className="text-gray-300">Custom</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Device Support</span>
              <span className="text-gray-300">Custom EEG Hardware</span>
            </div>
          </div>
        </div>

        {debugMode && (
          <div className="rounded-2xl border border-yellow-500/30 bg-yellow-500/5 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-yellow-400 mb-4">
              <Bug className="w-5 h-5" />
              <h3 className="font-medium">Debug Information</h3>
            </div>
            <div className="space-y-2 text-xs font-mono text-gray-400">
              <div>EEG Sampling Rate: 256 Hz</div>
              <div>Buffer Size: 1024 samples</div>
              <div>Processing Latency: ~45ms</div>
              <div>WebSocket Status: Connected</div>
              <div>Model Inference Time: ~12ms</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
