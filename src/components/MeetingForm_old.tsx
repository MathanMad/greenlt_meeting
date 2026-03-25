import React, { useState } from 'react';
import { X, Calendar, Clock, FileText, Bell, User } from 'lucide-react';
import { Meeting, MeetingStatus } from '../types';

interface MeetingFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (meeting: Omit<Meeting, 'id'>) => void;
  defaultGroup?: 'Past Dates' | 'Today' | 'This Week';
}

const MeetingForm = ({ isOpen, onClose, onSubmit, defaultGroup = 'Today' }: MeetingFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    status: 'Coming-Up' as MeetingStatus,
    purpose: '',
    date: '',
    time: '',
    type: 'Task',
    notification: '10 Minutes',
    minutesTakerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTiIuwDYK8e7JMosvmNvL0MlAr10zHk9oc2x8hDn7VBZMHC6POVNQzKXHJLIY65EfNrNeohORd7gRManVcilhIGUKgOgFJoEf3sOtpgOB-nW-Fjwn-_vpKEJzrqHxeHx8vcSDRd0tw1WCY3y6fdJX6utWo66gQkIzEaTvJAcU-bFpNHjBNUFY1LObaZtGTDZTvQJymV8qL7uh6RCBmcpUPdhaXr87eGTN-vHnQiyU-6tqRFJJ0SiLZLUQ7Od0-eeNSLStz_B9b_Gw',
    group: defaultGroup
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      name: '',
      status: 'Coming-Up',
      purpose: '',
      date: '',
      time: '',
      type: 'Task',
      notification: '10 Minutes',
      minutesTakerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTiIuwDYK8e7JMosvmNvL0MlAr10zHk9oc2x8hDn7VBZMHC6POVNQzKXHJLIY65EfNrNeohORd7gRManVcilhIGUKgOgFJoEf3sOtpgOB-nW-Fjwn-_vpKEJzrqHxeHx8vcSDRd0tw1WCY3y6fdJX6utWo66gQkIzEaTvJAcU-bFpNHjBNUFY1LObaZtGTDZTvQJymV8qL7uh6RCBmcpUPdhaXr87eGTN-vHnQiyU-6tqRFJJ0SiLZLUQ7Od0-eeNSLStz_B9b_Gw',
      group: defaultGroup
    });
    onClose();
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-surface-container-lowest rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-outline-variant/20">
          <h2 className="text-lg font-semibold text-on-surface">Create New Meeting</h2>
          <button 
            onClick={onClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-2">
              <FileText size={16} />
              Meeting Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Enter meeting name"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-2">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="Coming-Up">Coming Up</option>
              <option value="Running">Running</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-2">
              <FileText size={16} />
              Purpose of Meeting
            </label>
            <input
              type="text"
              required
              value={formData.purpose}
              onChange={(e) => handleChange('purpose', e.target.value)}
              className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Enter purpose"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-2">
                <Calendar size={16} />
                Date
              </label>
              <input
                type="text"
                required
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="e.g., 01-Jan-2024"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-2">
                <Clock size={16} />
                Time
              </label>
              <input
                type="text"
                required
                value={formData.time}
                onChange={(e) => handleChange('time', e.target.value)}
                className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="e.g., 11.30 am to 12.00 pm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-on-surface mb-2 block">
                Meeting Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => handleChange('type', e.target.value)}
                className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="Task">Task</option>
                <option value="Review">Review</option>
                <option value="Planning">Planning</option>
                <option value="General">General</option>
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-2">
                <Bell size={16} />
                Notification
              </label>
              <select
                value={formData.notification}
                onChange={(e) => handleChange('notification', e.target.value)}
                className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="5 Minutes">5 Minutes</option>
                <option value="10 Minutes">10 Minutes</option>
                <option value="15 Minutes">15 Minutes</option>
                <option value="30 Minutes">30 Minutes</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-on-surface mb-2 block">
              Group
            </label>
            <select
              value={formData.group}
              onChange={(e) => handleChange('group', e.target.value)}
              className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="Today">Today</option>
              <option value="This Week">This Week</option>
              <option value="Past Dates">Past Dates</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-surface-container text-on-surface border border-outline-variant/30 rounded-md text-sm font-medium hover:bg-surface-container-low transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-container transition-colors"
            >
              Create Meeting
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MeetingForm;
