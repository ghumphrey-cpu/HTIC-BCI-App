import { create } from 'zustand';
import { ExperimentProtocol, ExperimentTrial } from '../types';

interface ExperimentStore {
  currentProtocol: ExperimentProtocol | null;
  isRunning: boolean;
  currentTrialIndex: number;
  createProtocol: (name: string, participantId: string) => void;
  startProtocol: () => void;
  pauseProtocol: () => void;
  completeCurrentTrial: () => void;
  markEvent: (eventName: string) => void;
  resetProtocol: () => void;
}

const defaultTrials: ExperimentTrial[] = [
  { id: '1', name: 'Rest Baseline', type: 'rest', duration: 60, completed: false },
  { id: '2', name: 'Focused Reading', type: 'focus', duration: 120, completed: false },
  { id: '3', name: 'Math Task', type: 'math', duration: 180, completed: false },
  { id: '4', name: 'Intentional Distraction', type: 'distraction', duration: 90, completed: false },
  { id: '5', name: 'Mind Wandering', type: 'wandering', duration: 120, completed: false },
];

export const useExperimentStore = create<ExperimentStore>((set) => ({
  currentProtocol: null,
  isRunning: false,
  currentTrialIndex: 0,
  createProtocol: (name, participantId) =>
    set({
      currentProtocol: {
        id: `protocol-${Date.now()}`,
        name,
        participantId,
        trials: defaultTrials,
      },
    }),
  startProtocol: () =>
    set((state) => ({
      isRunning: true,
      currentProtocol: state.currentProtocol
        ? { ...state.currentProtocol, startTime: new Date() }
        : null,
    })),
  pauseProtocol: () => set({ isRunning: false }),
  completeCurrentTrial: () =>
    set((state) => {
      if (!state.currentProtocol) return state;
      const trials = [...state.currentProtocol.trials];
      if (trials[state.currentTrialIndex]) {
        trials[state.currentTrialIndex] = {
          ...trials[state.currentTrialIndex],
          completed: true,
          endTime: new Date(),
        };
      }
      return {
        currentProtocol: { ...state.currentProtocol, trials },
        currentTrialIndex: state.currentTrialIndex + 1,
      };
    }),
  markEvent: (eventName) => {
    console.log('Event marked:', eventName);
  },
  resetProtocol: () =>
    set({
      currentProtocol: null,
      isRunning: false,
      currentTrialIndex: 0,
    }),
}));
