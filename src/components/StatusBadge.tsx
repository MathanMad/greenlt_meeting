import { MeetingStatus } from '../types';

interface StatusBadgeProps {
  status: MeetingStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const styles = {
    'Completed': 'bg-status-completed-bg text-status-completed-text',
    'Running': 'bg-status-running-bg text-status-running-text',
    'Coming-Up': 'bg-status-coming-bg text-status-coming-text',
  };
  
  return (
    <span className={`px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
