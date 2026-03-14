import { useState } from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import { useFocusStore } from '../stores/useFocusStore';
import { FocusOrb } from '../components/FocusOrb';

export function Calibration() {
  const { calibration, setCalibrationStep, completeCalibration } = useFocusStore();
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [countdown, setCountdown] = useState(30);

  const steps = [
    {
      id: 'relaxation',
      title: 'Relaxation Baseline',
      description: 'Sit comfortably and let your mind rest. Try to minimize thoughts and stay relaxed.',
      duration: 5,
    },
    {
      id: 'focus',
      title: 'Focus Baseline',
      description: 'Focus intently on a single point or thought. Maintain this focus throughout the duration.',
      duration: 5,
    },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === calibration.step);
  const currentStep = steps[currentStepIndex];

  const startCalibration = () => {
    setIsCalibrating(true);
    setCountdown(currentStep.duration);

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsCalibrating(false);
          if (currentStepIndex < steps.length - 1) {
            setCalibrationStep(steps[currentStepIndex + 1].id as any);
          } else {
            completeCalibration();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  if (calibration.step === 'complete') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="w-24 h-24 rounded-full bg-purple-500/20 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-purple-400" />
          </div>
          <div>
            <h1 className="text-3xl font-light text-gray-100 mb-2">Calibration Complete</h1>
            <p className="text-gray-500">Your baseline measurements have been recorded successfully</p>
          </div>
          <div className="w-full rounded-2xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Relaxation Baseline</span>
                <span className="text-purple-400">Recorded</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Focus Baseline</span>
                <span className="text-purple-400">Recorded</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-800">
                <span className="text-gray-400">Completed</span>
                <span className="text-purple-400">
                  {calibration.completedAt && new Date(calibration.completedAt).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setCalibrationStep('relaxation')}
            className="px-6 py-3 rounded-xl bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors"
          >
            Recalibrate
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-100 mb-2">Calibration</h1>
        <p className="text-gray-500">Establish your baseline brain activity</p>
      </div>

      <div className="mb-8 flex gap-4">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`flex-1 rounded-xl border p-4 transition-all ${
              index === currentStepIndex
                ? 'border-purple-500 bg-purple-500/10'
                : index < currentStepIndex
                ? 'border-gray-800 bg-gray-900/30'
                : 'border-gray-800 bg-gray-900/10'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              {index < currentStepIndex ? (
                <CheckCircle className="w-5 h-5 text-purple-400" />
              ) : (
                <Circle className="w-5 h-5 text-gray-500" />
              )}
              <span className={`font-medium ${index === currentStepIndex ? 'text-gray-200' : 'text-gray-500'}`}>
                Step {index + 1}
              </span>
            </div>
            <div className="text-sm text-gray-400">{step.title}</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-gray-800 bg-gray-900/30 p-12 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center">
            <h2 className="text-2xl font-medium text-gray-200 mb-2">{currentStep.title}</h2>
            <p className="text-gray-400 max-w-md">{currentStep.description}</p>
          </div>

          <FocusOrb state={isCalibrating ? 'focused' : 'neutral'} size="medium" />

          {isCalibrating ? (
            <div className="text-center">
              <div className="text-6xl font-light text-gray-200 mb-2">{countdown}s</div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className="w-48 h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                    style={{ width: `${((currentStep.duration - countdown) / currentStep.duration) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={startCalibration}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium transition-all hover:scale-105"
            >
              Start {currentStep.title}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
