import { useState } from 'react';
import { CheckCircle, Circle, Play, Pause, Tag } from 'lucide-react';
import { useExperimentStore } from '../stores/useExperimentStore';

export function Experiment() {
  const {
    currentProtocol,
    isRunning,
    currentTrialIndex,
    createProtocol,
    startProtocol,
    pauseProtocol,
    completeCurrentTrial,
    markEvent,
  } = useExperimentStore();

  const [protocolName, setProtocolName] = useState('');
  const [participantId, setParticipantId] = useState('');

  const handleCreate = () => {
    if (protocolName && participantId) {
      createProtocol(protocolName, participantId);
    }
  };

  const currentTrial = currentProtocol?.trials[currentTrialIndex];

  if (!currentProtocol) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-light text-gray-100 mb-2">Experiment Protocol</h1>
          <p className="text-gray-500">Create and run structured data collection sessions</p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-8 backdrop-blur-sm">
          <h2 className="text-xl font-medium text-gray-200 mb-6">Create New Protocol</h2>

          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Protocol Name</label>
              <input
                type="text"
                value={protocolName}
                onChange={(e) => setProtocolName(e.target.value)}
                placeholder="e.g., Attention Study"
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Participant ID</label>
              <input
                type="text"
                value={participantId}
                onChange={(e) => setParticipantId(e.target.value)}
                placeholder="e.g., P001"
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-400 mb-4">Default Trial Blocks</h3>
            <div className="space-y-2">
              {[
                { name: 'Rest Baseline', duration: '1 min' },
                { name: 'Focused Reading', duration: '2 min' },
                { name: 'Math Task', duration: '3 min' },
                { name: 'Intentional Distraction', duration: '1.5 min' },
                { name: 'Mind Wandering', duration: '2 min' },
              ].map((trial, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 border border-gray-700"
                >
                  <span className="text-gray-300">{trial.name}</span>
                  <span className="text-sm text-gray-500">{trial.duration}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleCreate}
            disabled={!protocolName || !participantId}
            className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            Create Protocol
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-100 mb-2">{currentProtocol.name}</h1>
        <p className="text-gray-500">Participant: {currentProtocol.participantId}</p>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={isRunning ? pauseProtocol : startProtocol}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all ${
              isRunning
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-105'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                {currentProtocol.startTime ? 'Resume' : 'Start Protocol'}
              </>
            )}
          </button>

          {isRunning && (
            <button
              onClick={() => markEvent('manual-event')}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors"
            >
              <Tag className="w-4 h-4" />
              Mark Event
            </button>
          )}
        </div>

        <div className="text-sm text-gray-500">
          Trial {currentTrialIndex + 1} of {currentProtocol.trials.length}
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {currentProtocol.trials.map((trial, index) => {
          const isCurrent = index === currentTrialIndex;
          const isCompleted = trial.completed;
          const isPast = index < currentTrialIndex;

          return (
            <div
              key={trial.id}
              className={`rounded-xl border p-6 transition-all ${
                isCurrent
                  ? 'border-purple-500 bg-purple-500/10'
                  : isCompleted
                  ? 'border-gray-800 bg-gray-900/20'
                  : 'border-gray-800 bg-gray-900/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div>
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-purple-400" />
                    ) : isCurrent ? (
                      <Circle className="w-6 h-6 text-purple-400 fill-current" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-200">{trial.name}</h3>
                    <p className="text-sm text-gray-500">Duration: {trial.duration}s</p>
                  </div>
                </div>

                {isCurrent && isRunning && (
                  <button
                    onClick={completeCurrentTrial}
                    className="px-4 py-2 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors border border-purple-500/30 text-sm font-medium"
                  >
                    Complete Trial
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {currentTrialIndex >= currentProtocol.trials.length && (
        <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-8 backdrop-blur-sm text-center">
          <CheckCircle className="w-12 h-12 text-purple-400 mx-auto mb-4" />
          <h2 className="text-2xl font-medium text-gray-200 mb-2">Protocol Complete</h2>
          <p className="text-gray-400 mb-6">
            All trials have been completed. Data is ready for export.
          </p>
          <button
            onClick={() => window.location.href = '/export'}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium transition-all hover:scale-105"
          >
            Go to Export
          </button>
        </div>
      )}
    </div>
  );
}
