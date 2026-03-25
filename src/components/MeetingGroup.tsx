import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Plus } from 'lucide-react';
import { Meeting } from '../types';
import MeetingRow from './MeetingRow';

interface MeetingGroupProps {
  key?: string;
  groupName: 'Past Dates' | 'Today' | 'This Week';
  meetings: Meeting[];
  isExpanded: boolean;
  onToggle: () => void;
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

const MeetingGroup = ({ 
  groupName, 
  meetings, 
  isExpanded, 
  onToggle, 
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
}: MeetingGroupProps) => {
  return (
    <tbody className="before:content-[''] before:block before:h-4">
      <tr 
        className="group cursor-pointer"
        onClick={onToggle}
      >
        <td className="py-4" colSpan={8}>
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <motion.div
              animate={{ rotate: isExpanded ? 0 : -90 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={16} />
            </motion.div>
            {groupName}
            <span className="w-5 h-5 flex items-center justify-center bg-surface-container-lowest border border-primary text-[10px] rounded-full">
              {meetings.length}
            </span>
          </div>
        </td>
      </tr>
      
      <AnimatePresence initial={false}>
        {isExpanded && (
          <>
            <tr className="text-on-surface-variant/60 text-[11px] font-semibold uppercase tracking-wider border-t border-outline-variant/20">
              <th className="pb-4 pt-4 w-1/4 font-medium">Meeting Name</th>
              <th className="pb-4 pt-4 font-medium">Status</th>
              <th className="pb-4 pt-4 font-medium">Purpose of Meeting</th>
              <th className="pb-4 pt-4 font-medium">Date</th>
              <th className="pb-4 pt-4 font-medium">Start & End Time</th>
              <th className="pb-4 pt-4 font-medium">Meeting Type</th>
              <th className="pb-4 pt-4 font-medium">Notification</th>
              <th className="pb-4 pt-4 font-medium text-right pr-4">Minutes Taker</th>
            </tr>
            {meetings.map((meeting) => (
              <MeetingRow 
                key={meeting.id}
                meeting={meeting} 
                groupType={groupName}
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
            ))}
          </>
        )}
      </AnimatePresence>

      {groupName === 'Today' && isExpanded && (
        <tr className="border-t border-outline-variant/10">
          <td className="py-3 pl-4" colSpan={8}>
            <button 
              onClick={() => onAddMeeting?.()}
              className="text-primary text-sm flex items-center gap-1 font-semibold hover:bg-primary/5 px-2 py-1 rounded transition-colors"
            >
              <Plus size={18} /> Add
            </button>
          </td>
        </tr>
      )}
    </tbody>
  );
};

export default MeetingGroup;
