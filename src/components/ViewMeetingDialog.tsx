import React from 'react';
import { X, Calendar, Clock, FileText, Bell, User, Tag, AlertCircle } from 'lucide-react';
import { Meeting } from '../types';
import StatusBadge from './StatusBadge';

interface ViewMeetingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  meeting: Meeting | null;
  onAcceptMeeting?: (meeting: Meeting) => void;
  onJoinMeeting?: (meeting: Meeting) => void;
}

const ViewMeetingDialog = ({ isOpen, onClose, meeting, onAcceptMeeting, onJoinMeeting }: ViewMeetingDialogProps) => {
  if (!isOpen || !meeting) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface-container-lowest rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-outline-variant/20">
          <h2 className="text-lg font-semibold text-on-surface">Meeting Details</h2>
          <button 
            onClick={onClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Meeting Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-on-surface mb-2">{meeting.name}</h3>
              <div className="flex items-center gap-3">
                <StatusBadge status={meeting.status} />
                <span className="text-sm text-on-surface-variant">Type: {meeting.type}</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <img 
                alt="Minutes Taker" 
                className="w-12 h-12 rounded-full border border-surface-container-lowest shadow-sm" 
                src={meeting.minutesTakerAvatar}
                referrerPolicy="no-referrer"
              />
              <span className="text-xs text-on-surface-variant mt-1">Minutes Taker</span>
            </div>
          </div>

          {/* Meeting Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FileText size={18} className="text-on-surface-variant mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-on-surface">Purpose of Meeting</p>
                  <p className="text-sm text-on-surface-variant mt-1">{meeting.purpose}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar size={18} className="text-on-surface-variant mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-on-surface">Date</p>
                  <p className="text-sm text-on-surface-variant mt-1">{meeting.date}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={18} className="text-on-surface-variant mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-on-surface">Time</p>
                  <p className="text-sm text-on-surface-variant mt-1">{meeting.time}</p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Tag size={18} className="text-on-surface-variant mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-on-surface">Meeting Type</p>
                  <p className="text-sm text-on-surface-variant mt-1">{meeting.type}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Bell size={18} className="text-on-surface-variant mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-on-surface">Notification</p>
                  <p className="text-sm text-on-surface-variant mt-1">{meeting.notification}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <AlertCircle size={18} className="text-on-surface-variant mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-on-surface">Group</p>
                  <p className="text-sm text-on-surface-variant mt-1">{meeting.group}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Status Specific Information */}
          {meeting.status === 'Running' && (
            <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
              <div className="flex items-center gap-2 text-secondary">
                <AlertCircle size={18} />
                <p className="text-sm font-medium">Meeting is currently running</p>
              </div>
              <p className="text-sm text-on-surface-variant mt-1">You can join this meeting using the Join button.</p>
            </div>
          )}

          {meeting.status === 'Coming-Up' && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <div className="flex items-center gap-2 text-primary">
                <Clock size={18} />
                <p className="text-sm font-medium">Upcoming Meeting</p>
              </div>
              <p className="text-sm text-on-surface-variant mt-1">This meeting is scheduled for {meeting.date} at {meeting.time}</p>
            </div>
          )}

          {meeting.status === 'Completed' && (
            <div className="bg-status-completed-bg/20 border border-status-completed-bg/30 rounded-lg p-4">
              <div className="flex items-center gap-2 text-status-completed-text">
                <AlertCircle size={18} />
                <p className="text-sm font-medium">Completed Meeting</p>
              </div>
              <p className="text-sm text-on-surface-variant mt-1">This meeting was completed on {meeting.date}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-outline-variant/20">
            {meeting.status === 'Running' && (
              <button 
                onClick={() => onJoinMeeting?.(meeting)}
                className="px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-container transition-colors"
              >
                Join Meeting
              </button>
            )}
            {meeting.status === 'Coming-Up' && (
              <button 
                onClick={() => onAcceptMeeting?.(meeting)}
                className="px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-container transition-colors"
              >
                Accept Meeting
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 bg-surface-container text-on-surface border border-outline-variant/30 rounded-md text-sm font-medium hover:bg-surface-container-low transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewMeetingDialog;
