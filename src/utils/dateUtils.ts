import { Meeting } from '../types';

export const formatDateForDisplay = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

export const parseMeetingDate = (dateString: string): Date => {
  const dateParts = dateString.split('-');
  const months: { [key: string]: number } = {
    'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
    'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
  };
  
  // Handle both "DD-MMM-YYYY" and "DD-MMM-YY" formats
  let year = parseInt(dateParts[2]);
  if (dateParts[2].length === 2) {
    year = 2000 + year;
  }
  
  return new Date(year, months[dateParts[1]], parseInt(dateParts[0]));
};

export const getMeetingGroup = (meeting: Meeting): 'Past Dates' | 'Today' | 'This Week' => {
  const meetingDate = parseMeetingDate(meeting.date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  meetingDate.setHours(0, 0, 0, 0);
  
  const diffTime = meetingDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'Past Dates';
  if (diffDays === 0) return 'Today';
  if (diffDays > 0 && diffDays <= 7) return 'This Week';
  return 'This Week'; // Future meetings beyond this week
};

export const filterMeetingsByDateRange = (meetings: Meeting[], startDate: Date, endDate: Date): Meeting[] => {
  return meetings.filter(meeting => {
    const meetingDate = parseMeetingDate(meeting.date);
    return meetingDate >= startDate && meetingDate <= endDate;
  });
};

export const getDynamicDateRange = () => {
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - 7); // Show last 7 days
  const endOfWeek = new Date(today);
  endOfWeek.setDate(today.getDate() + 7); // Show next 7 days
  
  return {
    startDate: startOfWeek,
    endDate: endOfWeek,
    displayText: `${formatDateForDisplay(startOfWeek)} to ${formatDateForDisplay(endOfWeek)}`
  };
};

export const updateMeetingsWithCurrentGroups = (meetings: Meeting[]): Meeting[] => {
  return meetings.map(meeting => ({
    ...meeting,
    group: getMeetingGroup(meeting)
  }));
};
