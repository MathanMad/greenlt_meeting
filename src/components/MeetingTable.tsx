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
}

const MeetingTable = ({ meetings, expandedGroups, onToggleGroup, onAddMeeting, onDeleteMeeting, onEditMeeting, onViewMeeting, onAcceptMeeting, onJoinMeeting, onEndMeeting }: MeetingTableProps) => {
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
            />
          );
        })}
      </table>
    </main>
  );
};

export default MeetingTable;
