import { Meeting } from '../types';
import MeetingGroup from './MeetingGroup';

interface MeetingTableProps {
  meetings: Meeting[];
  expandedGroups: string[];
  onToggleGroup: (group: string) => void;
  onAddMeeting?: () => void;
  onDeleteMeeting?: (meetingId: string) => void;
  onEditMeeting?: (meeting: Meeting) => void;
  onViewMeeting?: (meeting: Meeting) => void;
  onAcceptMeeting?: (meeting: Meeting) => void;
  onJoinMeeting?: (meeting: Meeting) => void;
  onEndMeeting?: (meeting: Meeting) => void;
  onRecordingStateChange?: (meetingId: string, recording: Meeting['recording']) => void;
  onMeetingStateChange?: (meetingId: string, status: Meeting['status']) => void;
  activeMeetingId?: string;
}

const MeetingTable = ({ 
  meetings, 
  expandedGroups, 
  onToggleGroup, 
  onAddMeeting, 
  onDeleteMeeting, 
  onEditMeeting, 
  onViewMeeting, 
  onAcceptMeeting, 
  onJoinMeeting, 
  onEndMeeting,
  onRecordingStateChange,
  onMeetingStateChange,
  activeMeetingId
}: MeetingTableProps) => {
  const groups = ['Past Dates', 'Today', 'This Week'] as const;

  return (
    <main className="flex-1 px-8 pb-20 overflow-x-auto">
      <table className="w-full text-left border-collapse">
        {groups.map((group) => {
          const groupMeetings = meetings.filter(m => m.group === group);
          const isExpanded = expandedGroups.includes(group);
          
          return (
            <MeetingGroup
              key={group}
              groupName={group}
              meetings={groupMeetings}
              isExpanded={isExpanded}
              onToggle={() => onToggleGroup(group)}
              onAddMeeting={onAddMeeting}
              onDeleteMeeting={onDeleteMeeting}
              onEditMeeting={onEditMeeting}
              onViewMeeting={onViewMeeting}
              onAcceptMeeting={onAcceptMeeting}
              onJoinMeeting={onJoinMeeting}
              onEndMeeting={onEndMeeting}
              onRecordingStateChange={onRecordingStateChange}
              onMeetingStateChange={onMeetingStateChange}
              activeMeetingId={activeMeetingId}
            />
          );
        })}
      </table>
    </main>
  );
};

export default MeetingTable;
