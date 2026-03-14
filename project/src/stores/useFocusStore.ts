import { create } from 'zustand';
import { FocusSession, FocusMetrics, CalibrationData, FocusState } from '../types';

interface FocusStore {
  currentSession: FocusSession | null;
  metrics: FocusMetrics;
  calibration: CalibrationData;
  isSessionActive: boolean;
  startSession: (mode: FocusSession['mode']) => void;
  endSession: () => void;
  updateMetrics: (metrics: Partial<FocusMetrics>) => void;
  setFocusState: (state: FocusState) => void;
  setCalibrationStep: (step: CalibrationData['step']) => void;
  completeCalibration: () => void;
}

export const useFocusStore = create<FocusStore>((set) => ({
  currentSession: null,
  metrics: {
    currentScore: 0,
    state: 'neutral',
    signalQuality: 0,
    sessionDuration: 0,
  },
  calibration: {
    isCalibrated: false,
    step: 'relaxation',
  },
  isSessionActive: false,
  startSession: (mode) =>
    set({
      currentSession: {
        id: `session-${Date.now()}`,
        startTime: new Date(),
        duration: 0,
        mode,
        focusScore: 0,
        distractionEvents: 0,
        signalQuality: 0.8,
      },
      isSessionActive: true,
    }),
  endSession: () =>
    set((state) => ({
      currentSession: state.currentSession
        ? { ...state.currentSession, endTime: new Date() }
        : null,
      isSessionActive: false,
    })),
  updateMetrics: (newMetrics) =>
    set((state) => ({
      metrics: { ...state.metrics, ...newMetrics },
    })),
  setFocusState: (focusState) =>
    set((state) => ({
      metrics: { ...state.metrics, state: focusState },
    })),
  setCalibrationStep: (step) =>
    set((state) => ({
      calibration: { ...state.calibration, step },
    })),
  completeCalibration: () =>
    set((state) => ({
      calibration: {
        ...state.calibration,
        isCalibrated: true,
        step: 'complete',
        completedAt: new Date(),
      },
    })),
}));
