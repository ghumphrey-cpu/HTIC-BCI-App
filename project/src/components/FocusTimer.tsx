import { useEffect, useState } from 'react';

interface FocusTimerProps {
  isActive: boolean;
  initialSeconds?: number;
}

export function FocusTimer({ isActive, initialSeconds = 0 }: FocusTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive) {
      interval = window.setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive]);

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const formatTime = () => {
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="text-center">
      <div className="text-6xl font-light text-gray-200 tracking-wider font-mono">
        {formatTime()}
      </div>
    </div>
  );
}
