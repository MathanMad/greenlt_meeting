import { useState, useMemo } from 'react';
import { Meeting } from './types';
import { MOCK_MEETINGS } from './data/mockData';
import { getDynamicDateRange, filterMeetingsByDateRange, updateMeetingsWithCurrentGroups } from './utils/dateUtils';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import MeetingTable from './components/MeetingTable';
import Footer from './components/Footer';
import MeetingForm from './components/MeetingForm';
import EditMeetingForm from './components/EditMeetingForm';
import ViewMeetingDialog from './components/ViewMeetingDialog';

export default function App() {
  const [meetings, setMeetings] = useState<Meeting[]>(MOCK_MEETINGS);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['Past Dates', 'Today', 'This Week']);
  const [currentView, setCurrentView] = useState<'grid' | 'list' | 'calendar'>('grid');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [activeMeetingId, setActiveMeetingId] = useState<string | null>(null);

  // Apply date filtering and automatic grouping
  const filteredAndGroupedMeetings = useMemo(() => {
    const { startDate, endDate } = getDynamicDateRange();
    const filteredMeetings = filterMeetingsByDateRange(meetings, startDate, endDate);
    return updateMeetingsWithCurrentGroups(filteredMeetings);
  }, [meetings]);

  const toggleGroup = (group: string) => {
    setExpandedGroups(prev => 
      prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group]
    );
  };

  const handleAddMeeting = (meetingData: Omit<Meeting, 'id'>) => {
    const newMeeting: Meeting = {
      ...meetingData,
      id: Date.now().toString(),
    };
    setMeetings(prev => [...prev, newMeeting]);
  };

  const handleDeleteMeeting = (meetingId: string) => {
    setMeetings(prev => prev.filter(m => m.id !== meetingId));
  };

  const handleEditMeeting = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setIsEditFormOpen(true);
  };

  const handleUpdateMeeting = (updatedMeeting: Meeting) => {
    setMeetings(prev => prev.map(m => 
      m.id === updatedMeeting.id ? updatedMeeting : m
    ));
    setIsEditFormOpen(false);
    setSelectedMeeting(null);
  };

  const handleViewMeeting = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setIsViewDialogOpen(true);
  };

  const handleRecordingStateChange = (meetingId: string, recording: Meeting['recording']) => {
    setMeetings(prev => prev.map(m => 
      m.id === meetingId ? { ...m, recording } : m
    ));
  };

  const handleMeetingStateChange = (meetingId: string, status: Meeting['status']) => {
    setMeetings(prev => prev.map(m => 
      m.id === meetingId ? { ...m, status } : m
    ));
    
    // If meeting is completed, clear the active meeting
    if (status === 'Completed') {
      setActiveMeetingId(null);
    }
  };

  const handleAcceptMeeting = (meeting: Meeting) => {
    // Update meeting status to Running when accepted
    setMeetings(prev => prev.map(m => 
      m.id === meeting.id ? { ...m, status: 'Running' } : m
    ));
    alert(`Meeting "${meeting.name}" has been accepted and is now running.`);
  };

  const handleJoinMeeting = (meeting: Meeting) => {
    // If this is the active meeting and it's paused, resume it
    if (activeMeetingId === meeting.id && meeting.recording?.isPaused) {
      // Update recording state to resume
      handleRecordingStateChange(meeting.id, {
        ...meeting.recording,
        isPaused: false
      });
      return;
    }

    // If there's already an active meeting, don't allow joining another
    if (activeMeetingId && activeMeetingId !== meeting.id) {
      alert('Another meeting is already active. Please stop the current meeting first.');
      return;
    }

    // Set this meeting as active and initialize recording state
    setActiveMeetingId(meeting.id);
    handleMeetingStateChange(meeting.id, 'Running');
    handleRecordingStateChange(meeting.id, {
      isRecording: true,
      isPaused: false,
      elapsedSeconds: 0,
      startTime: Date.now()
    });
  };

  const handleEndMeeting = (meeting: Meeting) => {
    // Update meeting status to Completed and set end date/time
    const now = new Date();
    const endTime = `${now.getHours().toString().padStart(2, '0')}:${(Math.floor(now.getMinutes() / 30) * 30).toString().padStart(2, '0')} ${now.getHours() >= 12 ? 'pm' : 'am'}`;
    
    setMeetings(prev => prev.map(m => 
      m.id === meeting.id ? { 
        ...m, 
        status: 'Completed',
        time: `${meeting.time.split(' to ')[0]} to ${endTime}`,
        recording: undefined
      } : m
    ));
    
    // Clear active meeting if this was the active one
    if (activeMeetingId === meeting.id) {
      setActiveMeetingId(null);
    }
    
    alert(`Meeting "${meeting.name}" has been ended and marked as completed.`);
  };

  const openMeetingForm = () => {
    setIsFormOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <FilterBar 
        currentView={currentView}
        onViewChange={setCurrentView}
        onCreateMeeting={() => openMeetingForm()}
      />

      <MeetingTable 
        meetings={filteredAndGroupedMeetings}
        expandedGroups={expandedGroups}
        onToggleGroup={toggleGroup}
        onAddMeeting={openMeetingForm}
        onDeleteMeeting={handleDeleteMeeting}
        onEditMeeting={handleEditMeeting}
        onViewMeeting={handleViewMeeting}
        onAcceptMeeting={handleAcceptMeeting}
        onJoinMeeting={handleJoinMeeting}
        onEndMeeting={handleEndMeeting}
        onRecordingStateChange={handleRecordingStateChange}
        onMeetingStateChange={handleMeetingStateChange}
        activeMeetingId={activeMeetingId}
      />

      <Footer />

      <MeetingForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleAddMeeting}
      />

      <EditMeetingForm
        isOpen={isEditFormOpen}
        onClose={() => {
          setIsEditFormOpen(false);
          setSelectedMeeting(null);
        }}
        onSubmit={handleUpdateMeeting}
        meeting={selectedMeeting}
      />

      <ViewMeetingDialog
        isOpen={isViewDialogOpen}
        onClose={() => {
          setIsViewDialogOpen(false);
          setSelectedMeeting(null);
        }}
        meeting={selectedMeeting}
        onAcceptMeeting={handleAcceptMeeting}
        onJoinMeeting={handleJoinMeeting}
      />
    </div>
  );
}
