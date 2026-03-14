import { Battery, Wifi, AlertCircle, CheckCircle } from 'lucide-react';
import { SignalIndicator } from '../components/SignalIndicator';
import { useEEGStore } from '../stores/useEEGStore';

export function Connect() {
  const { device, signalQuality, connect, disconnect } = useEEGStore();
  const isConnected = device.status === 'connected';

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-100 mb-2">EEG Connection</h1>
        <p className="text-gray-500">Connect and monitor your EEG headset</p>
      </div>

      <div className="grid gap-6">
        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-8 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-medium text-gray-200 mb-2">Device Status</h2>
              <div className="flex items-center gap-2">
                {isConnected ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-purple-400" />
                    <span className="text-purple-400">Connected</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-500">Disconnected</span>
                  </>
                )}
              </div>
            </div>
            <button
              onClick={isConnected ? disconnect : connect}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                isConnected
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-105'
              }`}
            >
              {isConnected ? 'Disconnect' : 'Connect Device'}
            </button>
          </div>

          {isConnected && (
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-800">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-purple-500/10">
                  <Battery className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Battery</div>
                  <div className="text-2xl font-medium text-gray-200">{device.battery}%</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-purple-500/10">
                  <Wifi className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Signal Quality</div>
                  <div className="text-2xl font-medium text-gray-200">
                    {(device.signalQuality * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {isConnected && (
          <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-8 backdrop-blur-sm">
            <h2 className="text-xl font-medium text-gray-200 mb-6">Channel Signal Quality</h2>
            <div className="flex justify-around">
              <SignalIndicator label="TP9" quality={signalQuality.tp9 || 0.75} />
              <SignalIndicator label="AF7" quality={signalQuality.af7 || 0.85} />
              <SignalIndicator label="AF8" quality={signalQuality.af8 || 0.80} />
              <SignalIndicator label="TP10" quality={signalQuality.tp10 || 0.78} />
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-8 backdrop-blur-sm">
          <h2 className="text-xl font-medium text-gray-200 mb-4">Setup Instructions</h2>
          <ol className="space-y-3 text-gray-400">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">
                1
              </span>
              <span>Ensure your EEG device is charged and powered on</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">
                2
              </span>
              <span>Position the electrodes according to your device's configuration</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">
                3
              </span>
              <span>Ensure good skin contact for all sensors</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">
                4
              </span>
              <span>Click the Connect Device button above</span>
            </li>
          </ol>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-8 backdrop-blur-sm">
          <h2 className="text-xl font-medium text-gray-200 mb-4">Troubleshooting</h2>
          <div className="space-y-3 text-gray-400">
            <div>
              <h3 className="text-gray-300 font-medium mb-1">Poor Signal Quality</h3>
              <p className="text-sm">
                Make sure the sensors are making good contact with your skin. Try moistening the
                sensor pads slightly or adjusting the headset position.
              </p>
            </div>
            <div>
              <h3 className="text-gray-300 font-medium mb-1">Connection Issues</h3>
              <p className="text-sm">
                Ensure your connection interface (Bluetooth, USB, or WiFi) is enabled and the device is within range.
                Try restarting both the EEG device and the application.
              </p>
            </div>
            <div>
              <h3 className="text-gray-300 font-medium mb-1">Battery or Power Issues</h3>
              <p className="text-sm">
                Ensure the device is fully charged before sessions. Disconnect when not in use
                to preserve battery life.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
