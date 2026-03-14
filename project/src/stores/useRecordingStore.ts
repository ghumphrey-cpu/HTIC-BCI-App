import { create } from 'zustand';
import { RecordedSession } from '../types';

interface RecordingStore {
  sessions: RecordedSession[];
  addSession: (session: RecordedSession) => void;
  deleteSession: (id: string) => void;
  exportSession: (id: string, format: 'raw' | 'processed' | 'csv' | 'json') => void;
}

const mockSessions: RecordedSession[] = [
  {
    id: '1',
    date: new Date('2026-03-10T10:30:00'),
    duration: 1800,
    mode: 'focus',
    signalQuality: 0.92,
    focusScore: 0.78,
    dataSize: '2.3 MB',
  },
  {
    id: '2',
    date: new Date('2026-03-11T14:15:00'),
    duration: 3600,
    mode: 'research',
    signalQuality: 0.88,
    protocolName: 'Attention Study',
    trialsCompleted: 5,
    dataSize: '8.7 MB',
  },
  {
    id: '3',
    date: new Date('2026-03-12T09:00:00'),
    duration: 2400,
    mode: 'focus',
    signalQuality: 0.85,
    focusScore: 0.82,
    dataSize: '3.1 MB',
  },
];

export const useRecordingStore = create<RecordingStore>((set) => ({
  sessions: mockSessions,
  addSession: (session) =>
    set((state) => ({
      sessions: [...state.sessions, session],
    })),
  deleteSession: (id) =>
    set((state) => ({
      sessions: state.sessions.filter((s) => s.id !== id),
    })),
  exportSession: (id, format) => {
    console.log(`Exporting session ${id} as ${format}`);
  },
}));
