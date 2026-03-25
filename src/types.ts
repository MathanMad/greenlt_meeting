export type MeetingStatus = 'Completed' | 'Running' | 'Coming-Up';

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
}
