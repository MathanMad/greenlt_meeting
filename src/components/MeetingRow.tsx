import { motion } from 'motion/react';
import { Clock, X, BellRing, Edit2, Eye, Trash2, Play } from 'lucide-react';
import { Meeting } from '../types';
import StatusBadge from './StatusBadge';
import MeetingRecorder from './MeetingRecorder';

interface MeetingRowProps {
  key?: string;
  meeting: Meeting;
  groupType: 'Past Dates' | 'Today' | 'This Week';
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

const MeetingRow = ({ 
  meeting, 
  groupType, 
  onDeleteMeeting, 
  onEditMeeting, 
  onViewMeeting, 
  onAcceptMeeting, 
  onJoinMeeting, 
  onEndMeeting,
  onRecordingStateChange,
  onMeetingStateChange,
  activeMeetingId
}: MeetingRowProps) => {
  const getBorderColor = () => {
    if (groupType === 'Today') return 'border-secondary';
    return 'border-red-500';
  };

  return (
    <>
      <motion.tr 
        key={meeting.id}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="border-t border-outline-variant/10 hover:bg-surface-container-low transition-colors group relative"
      >
      <td className={`py-4 text-xs font-medium pl-4 border-l-2 ${getBorderColor()}`}>
        <div className="flex items-center gap-3">
          <span className="text-on-surface">{meeting.name}</span>
          
          {/* Join button for meetings that can be joined */}
          {groupType !== 'This Week' && meeting.status !== 'Completed' && (
            <>
              {activeMeetingId === meeting.id ? (
                // This meeting is active - show re-join button if paused, or hide if recording
                meeting.recording?.isPaused ? (
                  <button 
                    onClick={() => onJoinMeeting?.(meeting)}
                    className="bg-orange-500 text-white px-2 py-0.5 rounded-sm text-[10px] font-bold hover:bg-orange-600 transition-colors"
                  >
                    Re-Join
                  </button>
                ) : meeting.recording?.isRecording ? (
                  // Don't show any button when actively recording
                  null
                ) : (
                  // Show join button if meeting is active but not recording yet
                  <button 
                    onClick={() => onJoinMeeting?.(meeting)}
                    className="bg-primary text-white px-2 py-0.5 rounded-sm text-[10px] font-bold hover:bg-primary-container transition-colors"
                  >
                    Join
                  </button>
                )
              ) : (
                // Show join button if no meeting is active
                !activeMeetingId && (
                  <button 
                    onClick={() => onJoinMeeting?.(meeting)}
                    className="bg-primary text-white px-2 py-0.5 rounded-sm text-[10px] font-bold hover:bg-primary-container transition-colors"
                  >
                    Join
                  </button>
                )
              )}
            </>
          )}
          
          {/* Legacy buttons for existing functionality */}
          {meeting.status === 'Running' && groupType !== 'This Week' && !activeMeetingId && (
            <>
              <button 
                onClick={() => onEndMeeting?.(meeting)}
                className="bg-status-completed-bg text-status-completed-text px-2 py-0.5 rounded-sm text-[10px] font-bold hover:bg-status-completed-bg/80 transition-colors ml-2"
              >
                End
              </button>
            </>
          )}
          {meeting.status === 'Coming-Up' && groupType !== 'This Week' && !activeMeetingId && (
            <button 
              onClick={() => onAcceptMeeting?.(meeting)}
              className="bg-primary text-white px-2 py-0.5 rounded-sm text-[10px] font-bold hover:bg-primary-container transition-colors"
            >
              Accept
            </button>
          )}
          {(meeting.status === 'Running' || meeting.status === 'Coming-Up') && groupType !== 'This Week' && !activeMeetingId && (
            <X size={12} className="text-red-500 cursor-pointer hover:scale-110 transition-transform" />
          )}
          
          {/* Hover Actions - Edit and View icons for all groups, Delete only for Today */}
          <div className="flex items-center gap-2 ml-auto opacity-0 group-hover:opacity-100 transition-opacity pr-4">
            {meeting.status === 'Running' && groupType !== 'This Week' && <BellRing size={14} className="text-secondary cursor-pointer" />}
            <Edit2 
              size={14} 
              className="text-on-surface-variant/60 cursor-pointer hover:text-on-surface transition-colors" 
              onClick={() => onEditMeeting?.(meeting)}
            />
            {groupType === 'Today' && (
              <Trash2 
                size={14} 
                className="text-on-surface-variant/60 cursor-pointer hover:text-error transition-colors" 
                onClick={() => onDeleteMeeting?.(meeting.id)}
              />
            )}
            {groupType !== 'This Week' && (
              <Eye 
                size={14} 
                className="text-secondary cursor-pointer hover:text-primary" 
                onClick={() => onViewMeeting?.(meeting)}
              />
            )}
          </div>
        </div>
      </td>
      <td className="py-4">
        <StatusBadge status={meeting.status} />
      </td>
      <td className="py-4 text-xs text-on-surface-variant/70">
        {meeting.purpose}
      </td>
      <td className="py-4 text-xs text-on-surface">
        {meeting.date}
      </td>
      <td className="py-4 text-xs text-on-surface">
        {meeting.time}
      </td>
      <td className="py-4 text-xs text-on-surface">
        {meeting.type}
      </td>
      <td className="py-4 text-xs text-on-surface flex items-center gap-1">
        <Clock size={14} className="text-on-surface-variant/40" />
        {meeting.notification}
      </td>
      <td className="py-4 text-right pr-4">
        <img 
          alt="Minutes Taker" 
          className="w-6 h-6 rounded-full inline-block border border-surface-container-lowest shadow-sm" 
          src={meeting.minutesTakerAvatar}
          referrerPolicy="no-referrer"
        />
      </td>
    </motion.tr>
    
    {/* Meeting Recorder Row - shown when meeting is active */}
    {activeMeetingId === meeting.id && (
      <motion.tr
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
      >
        <td colSpan={8} className="p-0">
          <div className="px-4 pb-4">
            <MeetingRecorder
              meeting={meeting}
              onRecordingStateChange={onRecordingStateChange || (() => {})}
              onMeetingStateChange={onMeetingStateChange || (() => {})}
            />
          </div>
        </td>
      </motion.tr>
    )}
    </>
  );
};

export default MeetingRow;
