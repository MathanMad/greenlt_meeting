export type MeetingStatus = 'Completed' | 'Running' | 'Coming-Up';
export type RecordingState = 'idle' | 'recording' | 'paused' | 'stopped';

export interface MeetingRecording {
  isRecording: boolean;
  isPaused: boolean;
  startTime?: number;
  elapsedSeconds: number;
  mediaRecorder?: MediaRecorder;
}

export interface Meeting {
  id: string;
  name: string;
  status: MeetingStatus;
  purpose: string;
  date: string;
  time: string;
  type: string;
  notification: string;
  minutesTakerAvatar: string;
  group: 'Past Dates' | 'Today' | 'This Week';
  recording?: MeetingRecording;
}
