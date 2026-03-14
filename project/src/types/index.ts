export type FocusState = 'focused' | 'neutral' | 'distracted';

export type DeviceStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

export type CalibrationStep = 'relaxation' | 'focus' | 'complete';

export type SessionMode = 'focus' | 'research';

export interface EEGDevice {
  status: DeviceStatus;
  battery: number;
  signalQuality: number;
  lastConnected?: Date;
}

export interface SignalQuality {
  tp9: number;
  af7: number;
  af8: number;
  tp10: number;
}

export interface CalibrationData {
  isCalibrated: boolean;
  step: CalibrationStep;
  relaxationBaseline?: number;
  focusBaseline?: number;
  completedAt?: Date;
}

export interface FocusSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  duration: number;
  mode: SessionMode;
  focusScore: number;
  distractionEvents: number;
  signalQuality: number;
}

export interface FocusMetrics {
  currentScore: number;
  state: FocusState;
  signalQuality: number;
  sessionDuration: number;
}

export interface ExperimentProtocol {
  id: string;
  name: string;
  participantId: string;
  trials: ExperimentTrial[];
  startTime?: Date;
  endTime?: Date;
}

export interface ExperimentTrial {
  id: string;
  name: string;
  type: 'rest' | 'focus' | 'math' | 'distraction' | 'wandering';
  duration: number;
  completed: boolean;
  startTime?: Date;
  endTime?: Date;
}

export interface RecordedSession {
  id: string;
  date: Date;
  duration: number;
  mode: SessionMode;
  signalQuality: number;
  protocolName?: string;
  trialsCompleted?: number;
  focusScore?: number;
  dataSize: string;
}

export interface EEGDataPoint {
  timestamp: number;
  tp9: number;
  af7: number;
  af8: number;
  tp10: number;
}

export interface ProcessedData {
  timestamp: number;
  focusScore: number;
  state: FocusState;
}
