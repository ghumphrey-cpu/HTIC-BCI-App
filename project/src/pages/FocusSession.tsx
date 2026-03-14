import { useState, useEffect } from 'react';
import { Play, Pause, Square } from 'lucide-react';
import { FocusOrb } from '../components/FocusOrb';
import { FocusTimer } from '../components/FocusTimer';
import { useFocusStore } from '../stores/useFocusStore';
import { useNavigate } from 'react-router-dom';

function generateMathProblem() {
  const operations = [
    () => {
      const a = Math.floor(Math.random() * 20) + 5;
      const b = Math.floor(Math.random() * 15) + 3;
      const c = Math.floor(Math.random() * 10) + 2;
      const answer = a * b + c;
      return { problem: `${a}x + ${c} = ${answer}, solve for x`, answer: b };
    },
    () => {
      const a = Math.floor(Math.random() * 15) + 2;
      const b = Math.floor(Math.random() * 12) + 3;
      const c = Math.floor(Math.random() * 8) + 1;
      const answer = (a * b - c) / a;
      return { problem: `${a}(x + ${c}) = ${a * b}, solve for x`, answer: Math.round(answer) };
    },
    () => {
      const a = Math.floor(Math.random() * 10) + 2;
      const b = Math.floor(Math.random() * 8) + 1;
      const c = Math.floor(Math.random() * 15) + 5;
      const answer = (c - b) / a;
      return { problem: `${a}x + ${b} = ${c}, solve for x`, answer: Math.round(answer * 10) / 10 };
    },
  ];

  return operations[Math.floor(Math.random() * operations.length)]();
}

export function FocusSession() {
  const navigate = useNavigate();
  const { metrics, isSessionActive, startSession, endSession, setFocusState } = useFocusStore();
  const [isPaused, setIsPaused] = useState(false);
  const [mathProblem, setMathProblem] = useState(generateMathProblem());
  const [userAnswer, setUserAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleStart = () => {
    startSession('focus');
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleEnd = () => {
    endSession();
    navigate('/sessions');
  };

  const cycleState = () => {
    const states: Array<typeof metrics.state> = ['neutral', 'focused', 'distracted'];
    const currentIndex = states.indexOf(metrics.state);
    const nextState = states[(currentIndex + 1) % states.length];
    setFocusState(nextState);
  };

  const handleSubmitAnswer = () => {
    const userNum = parseFloat(userAnswer);
    if (Math.abs(userNum - mathProblem.answer) < 0.1) {
      setIsCorrect(true);
      setTimeout(() => {
        setMathProblem(generateMathProblem());
        setUserAnswer('');
        setIsCorrect(null);
      }, 2000);
    } else {
      setIsCorrect(false);
      setTimeout(() => {
        setIsCorrect(null);
      }, 2000);
    }
  };

  const getStateBadgeColor = () => {
    switch (metrics.state) {
      case 'focused':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'distracted':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-700/20 text-gray-400 border-gray-700/30';
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-gray-100 mb-2">Focus Session</h1>
        <p className="text-gray-500">Maintain your focus and track your progress</p>
      </div>

      <div className="flex flex-col items-center gap-12">
        <div className="relative">
          <FocusOrb state={metrics.state} size="large" />
          <button
            onClick={cycleState}
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-600 hover:text-gray-400"
          >
            (demo: click to cycle states)
          </button>
        </div>

        <div className="w-full max-w-md space-y-6">
          <FocusTimer isActive={isSessionActive && !isPaused} />

          <div className="flex justify-center gap-4">
            {!isSessionActive ? (
              <button
                onClick={handleStart}
                className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium transition-all hover:scale-105"
              >
                <Play className="w-5 h-5" />
                Start Session
              </button>
            ) : (
              <>
                <button
                  onClick={handlePause}
                  className="flex items-center gap-3 px-6 py-3 rounded-full bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors"
                >
                  {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                  {isPaused ? 'Resume' : 'Pause'}
                </button>
                <button
                  onClick={handleEnd}
                  className="flex items-center gap-3 px-6 py-3 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors border border-red-500/30"
                >
                  <Square className="w-5 h-5" />
                  End Session
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 w-full max-w-2xl">
          <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm text-center">
            <div className="text-sm text-gray-500 mb-2">Focus State</div>
            <button
              onClick={cycleState}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${getStateBadgeColor()}`}
            >
              {metrics.state}
            </button>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm text-center">
            <div className="text-sm text-gray-500 mb-2">Focus Score</div>
            <div className="text-3xl font-light text-gray-200">
              {(metrics.currentScore * 100).toFixed(0)}
            </div>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm text-center">
            <div className="text-sm text-gray-500 mb-2">Signal Quality</div>
            <div className="text-3xl font-light text-gray-200">
              {(metrics.signalQuality * 100).toFixed(0)}%
            </div>
          </div>
        </div>

        {isSessionActive && (
          <div className="w-full max-w-2xl rounded-xl border border-gray-800 bg-gray-900/30 p-6 backdrop-blur-sm">
            <h3 className="text-sm font-medium text-gray-400 mb-4">Focus Challenge: Solve for x</h3>
            <div className="space-y-4">
              <div className="text-2xl font-light text-gray-200 text-center py-4">
                {mathProblem.problem}
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmitAnswer()}
                  placeholder="Your answer..."
                  className="flex-1 px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
                />
                <button
                  onClick={handleSubmitAnswer}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium transition-all hover:scale-105"
                >
                  Submit
                </button>
              </div>
              {isCorrect !== null && (
                <div className={`text-center py-2 rounded-lg ${isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {isCorrect ? 'Correct! Great focus!' : 'Try again!'}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
