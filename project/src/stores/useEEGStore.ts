import { create } from 'zustand';
import { EEGDevice, SignalQuality } from '../types';

interface EEGStore {
  device: EEGDevice;
  signalQuality: SignalQuality;
  isRecording: boolean;
  setDeviceStatus: (status: EEGDevice['status']) => void;
  setBattery: (battery: number) => void;
  setSignalQuality: (quality: SignalQuality) => void;
  startRecording: () => void;
  stopRecording: () => void;
  connect: () => void;
  disconnect: () => void;
}

export const useEEGStore = create<EEGStore>((set) => ({
  device: {
    status: 'disconnected',
    battery: 0,
    signalQuality: 0,
  },
  signalQuality: {
    tp9: 0,
    af7: 0,
    af8: 0,
    tp10: 0,
  },
  isRecording: false,
  setDeviceStatus: (status) =>
    set((state) => ({
      device: { ...state.device, status },
    })),
  setBattery: (battery) =>
    set((state) => ({
      device: { ...state.device, battery },
    })),
  setSignalQuality: (quality) =>
    set({ signalQuality: quality }),
  startRecording: () => set({ isRecording: true }),
  stopRecording: () => set({ isRecording: false }),
  connect: () =>
    set((state) => ({
      device: { ...state.device, status: 'connected', battery: 85, signalQuality: 0.8 },
    })),
  disconnect: () =>
    set((state) => ({
      device: { ...state.device, status: 'disconnected', battery: 0, signalQuality: 0 },
    })),
}));
