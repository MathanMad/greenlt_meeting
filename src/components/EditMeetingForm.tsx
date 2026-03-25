import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, FileText, Bell, AlertCircle } from 'lucide-react';
import { Meeting, MeetingStatus } from '../types';

interface EditMeetingFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (meeting: Meeting) => void;
  meeting: Meeting | null;
}

const EditMeetingForm = ({ isOpen, onClose, onSubmit, meeting }: EditMeetingFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    status: 'Coming-Up' as MeetingStatus,
    purpose: '',
    date: '',
    time: '',
    type: 'Task',
    notification: '10 Minutes',
    minutesTakerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTiIuwDYK8e7JMosvmNvL0MlAr10zHk9oc2x8hDn7VBZMHC6POVNQzKXHJLIY65EfNrNeohORd7gRManVcilhIGUKgOgFJoEf3sOtpgOB-nW-Fjwn-_vpKEJzrqHxeHx8vcSDRd0tw1WCY3y6fdJX6utWo66gQkIzEaTvJAcU-bFpNHjBNUFY1LObaZtGTDZTvQJymV8qL7uh6RCBmcpUPdhaXr87eGTN-vHnQiyU-6tqRFJJ0SiLZLUQ7Od0-eeNSLStz_B9b_Gw',
  });

  const [errors, setErrors] = useState({
    date: '',
    time: '',
  });

  useEffect(() => {
    if (meeting) {
      // Convert date format from "01-Jan-2024" to "2024-01-01"
      const dateParts = meeting.date.split('-');
      const months: { [key: string]: string } = {
        'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04', 'May': '05', 'Jun': '06',
        'Jul': '07', 'Aug': '08', 'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
      };
      
      // Handle both "DD-MMM-YYYY" and "DD-MMM-YY" formats
      let year = dateParts[2];
      if (year.length === 2) {
        year = `20${year}`;
      }
      
      const formattedDate = `${year}-${months[dateParts[1]]}-${dateParts[0].padStart(2, '0')}`;
      
      setFormData({
        name: meeting.name,
        status: meeting.status,
        purpose: meeting.purpose,
        date: formattedDate,
        time: meeting.time,
        type: meeting.type,
        notification: meeting.notification,
        minutesTakerAvatar: meeting.minutesTakerAvatar,
      });
    }
  }, [meeting]);

  if (!isOpen || !meeting) return null;

  const validateDate = (dateString: string): string => {
    if (!dateString) return 'Date is required';
    
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      return 'Date must be today or in the future';
    }
    
    return '';
  };

  const validateTime = (dateString: string, timeString: string): string => {
    if (!timeString) return 'Time is required';
    
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // If it's today, check if time is in the future
    if (selectedDate.getTime() === today.getTime()) {
      const [time, period] = timeString.split(' ');
      const [hours, minutes] = time.split('.').map(Number);
      
      let totalMinutes = hours * 60 + minutes;
      if (period === 'pm' && hours !== 12) totalMinutes += 12 * 60;
      if (period === 'am' && hours === 12) totalMinutes = 0;
      
      const now = new Date();
      const currentTotalMinutes = now.getHours() * 60 + now.getMinutes();
      
      if (totalMinutes <= currentTotalMinutes) {
        return 'Time must be in the future for today';
      }
    }
    
    return '';
  };

  const getGroupFromDate = (dateString: string): 'Past Dates' | 'Today' | 'This Week' => {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);
    
    const diffTime = selectedDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays > 0 && diffDays <= 7) return 'This Week';
    if (diffDays < 0) return 'Past Dates';
    return 'This Week';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const dateError = validateDate(formData.date);
    const timeError = validateTime(formData.date, formData.time);
    
    setErrors({ date: dateError, time: timeError });
    
    if (dateError || timeError) {
      return;
    }

    const group = getGroupFromDate(formData.date);
    
    onSubmit({
      ...formData,
      id: meeting.id,
      date: formatDate(formData.date),
      group,
    });
    
    onClose();
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    
    // Ensure we have a valid date
    if (isNaN(date.getTime())) {
      return dateString; // Return original if invalid
    }
    
    const day = date.getDate().toString().padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day}-${month}-${year}`;
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear errors when user starts typing
    if (field === 'date') {
      setErrors(prev => ({ ...prev, date: '', time: '' }));
    } else if (field === 'time') {
      setErrors(prev => ({ ...prev, time: '' }));
    }
  };

  const generateTimeOptions = () => {
    const options = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
        const period = hour < 12 ? 'am' : 'pm';
        const displayMinute = minute.toString().padStart(2, '0');
        options.push(`${displayHour}.${displayMinute} ${period}`);
      }
    }
    return options;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface-container-lowest rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-outline-variant/20 sticky top-0 bg-surface-container-lowest z-10">
          <h2 className="text-lg font-semibold text-on-surface">Edit Meeting</h2>
          <button 
            onClick={onClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Meeting Name */}
            <div className="lg:col-span-2">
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

            {/* Status */}
            <div>
              <label className="text-sm font-medium text-on-surface mb-2 block">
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

            {/* Purpose */}
            <div className="lg:col-span-3">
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

            {/* Date */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-2">
                <Calendar size={16} />
                Date
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-3 py-2 bg-surface-container border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.date ? 'border-red-500' : 'border-outline-variant/30'
                }`}
              />
              {errors.date && (
                <div className="flex items-center gap-1 mt-1 text-red-500 text-xs">
                  <AlertCircle size={12} />
                  {errors.date}
                </div>
              )}
            </div>

            {/* Time */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-2">
                <Clock size={16} />
                Time
              </label>
              <select
                required
                value={formData.time}
                onChange={(e) => handleChange('time', e.target.value)}
                className={`w-full px-3 py-2 bg-surface-container border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.time ? 'border-red-500' : 'border-outline-variant/30'
                }`}
              >
                <option value="">Select time</option>
                {generateTimeOptions().map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
              {errors.time && (
                <div className="flex items-center gap-1 mt-1 text-red-500 text-xs">
                  <AlertCircle size={12} />
                  {errors.time}
                </div>
              )}
            </div>

            {/* Meeting Type */}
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

            {/* Notification */}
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

            {/* Group Info */}
            <div>
              <label className="text-sm font-medium text-on-surface mb-2 block">
                Auto-assigned Group
              </label>
              <div className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-md text-sm text-on-surface-variant">
                {formData.date ? getGroupFromDate(formData.date) : 'Select date first'}
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-6">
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
              Update Meeting
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditMeetingForm;
