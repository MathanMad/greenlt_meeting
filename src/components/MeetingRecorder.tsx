import { useState, useEffect, useRef } from 'react';
import { Meeting, MeetingRecording } from '../types';
import { Play, Pause, Square } from 'lucide-react';

interface MeetingRecorderProps {
  meeting: Meeting;
  onRecordingStateChange: (meetingId: string, recording: MeetingRecording) => void;
  onMeetingStateChange: (meetingId: string, status: Meeting['status']) => void;
}

const MeetingRecorder = ({ meeting, onRecordingStateChange, onMeetingStateChange }: MeetingRecorderProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Format time as HH:MM:SS
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = async () => {
    try {
      // Get screen recording with audio
      const stream = await navigator.mediaDevices.getDisplayMedia({ 
        video: true, 
        audio: true 
      });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        // Save screen recording with audio
        console.log('Screen recording saved:', blob);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${meeting.name}-screen-recording.webm`;
        a.click();
        URL.revokeObjectURL(url);
      };

      // Handle when user stops screen sharing via browser UI
      stream.getVideoTracks()[0].addEventListener('ended', () => {
        stopRecording();
      });

      mediaRecorder.start();
      setIsRecording(true);
      setIsPaused(false);
      setIsTimerActive(true);
      setElapsedSeconds(0);
      onMeetingStateChange(meeting.id, 'Running');
    } catch (error) {
      console.error('Error accessing screen recording:', error);
      // Mock recording for demo purposes
      setIsRecording(true);
      setIsPaused(false);
      setIsTimerActive(true);
      setElapsedSeconds(0);
      onMeetingStateChange(meeting.id, 'Running');
    }
  };

  // Auto-start recording when component mounts for an active meeting
  useEffect(() => {
    if (meeting.status === 'Running' && !isRecording) {
      startRecording();
    }
  }, [meeting.id]); // Only run on mount/meeting change

  // Handle external resume signal (when Re-Join is clicked)
  useEffect(() => {
    if (isRecording && isPaused && meeting.recording?.isPaused === false) {
      resumeRecording();
    }
  }, [meeting.recording?.isPaused]);

  // Timer effect
  useEffect(() => {
    if (isTimerActive && !isPaused) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTimerActive, isPaused]);

  // Update recording state when timer changes
  useEffect(() => {
    const recording: MeetingRecording = {
      isRecording,
      isPaused,
      elapsedSeconds,
      startTime: isRecording ? (meeting.recording?.startTime || Date.now()) : undefined,
      mediaRecorder: mediaRecorderRef.current || undefined
    };
    onRecordingStateChange(meeting.id, recording);
  }, [isRecording, isPaused, elapsedSeconds]);

  const pauseRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.pause();
    }
    setIsPaused(true);
    // Update recording state to show paused
    onRecordingStateChange(meeting.id, {
      isRecording: true,
      isPaused: true,
      elapsedSeconds,
      startTime: meeting.recording?.startTime
    });
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
      mediaRecorderRef.current.resume();
    }
    setIsPaused(false);
    // Update recording state to show resumed
    onRecordingStateChange(meeting.id, {
      isRecording: true,
      isPaused: false,
      elapsedSeconds,
      startTime: meeting.recording?.startTime
    });
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
    
    setIsRecording(false);
    setIsPaused(false);
    setIsTimerActive(false);
    setElapsedSeconds(0);
    
    // Clear recording state
    onRecordingStateChange(meeting.id, {
      isRecording: false,
      isPaused: false,
      elapsedSeconds: 0
    });
    
    // Update meeting status to completed
    onMeetingStateChange(meeting.id, 'Completed');
  };

  if (!isRecording) {
    return null;
  }

  return (
    <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
      {/* Timer Display */}
      <div className="flex items-center gap-2">
        <div className="text-lg font-mono font-semibold text-gray-700">
          {formatTime(elapsedSeconds)}
        </div>
        {isRecording && !isPaused && (
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        )}
      </div>

      {/* Recording Indicator */}
      <div className="flex items-center gap-1 text-sm text-gray-600">
        {isRecording && !isPaused ? (
          <>
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <span>Screen Recording</span>
          </>
        ) : (
          <>
            <div className="w-4 h-4 bg-gray-400 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <span>Paused</span>
          </>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-2">
        {!isPaused ? (
          <button
            onClick={pauseRecording}
            className="p-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
            title="Pause Recording"
          >
            <Pause className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={resumeRecording}
            className="p-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            title="Resume Recording"
          >
            <Play className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={stopRecording}
          className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          title="Stop Recording"
        >
          <Square className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default MeetingRecorder;
