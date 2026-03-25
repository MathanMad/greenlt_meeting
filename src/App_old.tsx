import { useState } from 'react';
import { 
  Menu, 
  Leaf, 
  Clock, 
  Info, 
  Filter, 
  ChevronDown, 
  Search, 
  Bell, 
  LayoutGrid, 
  List, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  SlidersHorizontal, 
  FileText, 
  FileSpreadsheet, 
  Plus,
  Eye,
  Edit2,
  Trash2,
  X,
  BellRing
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_MEETINGS, Meeting, MeetingStatus } from './types';

const StatusBadge = ({ status }: { status: MeetingStatus }) => {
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

export default function App() {
  const [meetings] = useState<Meeting[]>(MOCK_MEETINGS);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['Past Dates', 'Today', 'This Week']);

  const toggleGroup = (group: string) => {
    setExpandedGroups(prev => 
      prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group]
    );
  };

  const groups = ['Past Dates', 'Today', 'This Week'] as const;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-outline-variant/20 bg-surface-container-lowest sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button className="text-primary hover:bg-primary/5 p-1 rounded-md transition-colors">
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Leaf size={16} className="text-white fill-current" />
            </div>
            <span className="text-lg font-bold tracking-tight text-on-surface">MEETING</span>
            <ChevronRight size={14} className="text-on-surface-variant/40" />
          </div>
        </div>

        {/* Center Timer */}
        <div className="flex items-center gap-2 px-4 py-1.5 bg-surface-container-low border border-outline-variant/30 rounded-full text-sm font-medium text-on-surface-variant">
          <Clock size={16} />
          <span className="font-mono">02:00:00</span>
          <Info size={16} className="text-on-surface-variant/40 cursor-help" />
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 px-2 py-1 border border-outline-variant/30 rounded text-on-surface-variant hover:bg-surface-container-low cursor-pointer transition-colors">
            <Filter size={18} />
            <ChevronDown size={14} />
          </div>
          <div className="relative group">
            <input 
              className="pl-3 pr-8 py-1.5 bg-surface-container-low border border-outline-variant/30 rounded text-sm w-48 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all group-hover:border-outline-variant/60" 
              placeholder="Search" 
              type="text"
            />
            <Search size={18} className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant/40" />
          </div>
          <button className="text-on-surface-variant relative p-1 hover:bg-surface-container-low rounded-full transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full border border-surface-container-lowest"></span>
          </button>
        </div>
      </header>

      {/* Sub-header / Filters */}
      <div className="px-8 py-6 flex items-center justify-between bg-surface">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <button className="p-1.5 border border-primary bg-primary/5 text-primary rounded shadow-sm">
              <LayoutGrid size={20} />
            </button>
            <button className="p-1.5 text-on-surface-variant/40 hover:bg-surface-container-low rounded transition-colors">
              <List size={20} />
            </button>
            <button className="p-1.5 text-on-surface-variant/40 hover:bg-surface-container-low rounded transition-colors">
              <Calendar size={20} />
            </button>
          </div>
          <div className="flex items-center gap-1 text-sm text-on-surface-variant">
            <span>Group by :</span>
            <button className="font-semibold text-primary flex items-center gap-1 hover:underline">
              Date <ChevronDown size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
            <ChevronLeft size={20} className="text-on-surface-variant/40 cursor-pointer hover:text-primary transition-colors" />
            <span className="text-sm font-semibold text-on-surface">01-Jan-2024 to 21-Jan-2024</span>
            <ChevronRight size={20} className="text-on-surface-variant/40 cursor-pointer hover:text-primary transition-colors" />
          </div>
          <div className="flex items-center gap-4">
            <button className="text-primary font-bold text-sm hover:underline">Create Meeting</button>
            <div className="h-4 w-px bg-outline-variant/20"></div>
            <button className="flex items-center gap-1 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">
              Week <ChevronDown size={14} />
            </button>
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={18} className="text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
              <div className="flex items-center gap-1">
                <FileText size={18} className="text-red-400 cursor-pointer hover:text-red-500 transition-colors" />
                <FileSpreadsheet size={18} className="text-secondary cursor-pointer hover:text-secondary/80 transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Table */}
      <main className="flex-1 px-8 pb-20 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-on-surface-variant/60 text-[11px] font-semibold uppercase tracking-wider">
              <th className="pb-4 w-1/4 font-medium">Meeting Name</th>
              <th className="pb-4 font-medium">Status</th>
              <th className="pb-4 font-medium">Purpose of Meeting</th>
              <th className="pb-4 font-medium">Date</th>
              <th className="pb-4 font-medium">Start & End Time</th>
              <th className="pb-4 font-medium">Meeting Type</th>
              <th className="pb-4 font-medium">Notification</th>
              <th className="pb-4 font-medium text-right pr-4">
                Minutes Taker <ChevronDown size={12} className="inline ml-1" />
              </th>
            </tr>
          </thead>
          
          {groups.map((group) => {
            const groupMeetings = meetings.filter(m => m.group === group);
            const isExpanded = expandedGroups.includes(group);
            
            return (
              <tbody key={group} className="before:content-[''] before:block before:h-4">
                <tr 
                  className="group cursor-pointer"
                  onClick={() => toggleGroup(group)}
                >
                  <td className="py-4" colSpan={8}>
                    <div className="flex items-center gap-2 text-primary font-bold text-sm">
                      <motion.div
                        animate={{ rotate: isExpanded ? 0 : -90 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={16} />
                      </motion.div>
                      {group}
                      <span className="w-5 h-5 flex items-center justify-center bg-surface-container-lowest border border-primary text-[10px] rounded-full">
                        {groupMeetings.length}
                      </span>
                    </div>
                  </td>
                </tr>
                
                <AnimatePresence initial={false}>
                  {isExpanded && groupMeetings.map((meeting) => (
                    <motion.tr 
                      key={meeting.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="border-t border-outline-variant/10 hover:bg-surface-container-low transition-colors group relative"
                    >
                      <td className={`py-4 text-xs font-medium pl-4 border-l-2 ${group === 'Today' ? 'border-secondary' : 'border-red-500'}`}>
                        <div className="flex items-center gap-3">
                          <span className="text-on-surface">{meeting.name}</span>
                          {meeting.status === 'Running' && (
                            <button className="bg-primary text-white px-2 py-0.5 rounded-sm text-[10px] font-bold hover:bg-primary-container transition-colors">
                              Join
                            </button>
                          )}
                          {meeting.status === 'Coming-Up' && (
                            <button className="bg-primary text-white px-2 py-0.5 rounded-sm text-[10px] font-bold hover:bg-primary-container transition-colors">
                              Accept
                            </button>
                          )}
                          {(meeting.status === 'Running' || meeting.status === 'Coming-Up') && (
                            <X size={12} className="text-red-500 cursor-pointer hover:scale-110 transition-transform" />
                          )}
                          
                          {/* Hover Actions */}
                          <div className="flex items-center gap-2 ml-auto opacity-0 group-hover:opacity-100 transition-opacity pr-4">
                            {meeting.status === 'Running' && <BellRing size={14} className="text-secondary cursor-pointer" />}
                            <Edit2 size={14} className="text-secondary cursor-pointer hover:text-primary" />
                            <Eye size={14} className="text-secondary cursor-pointer hover:text-primary" />
                            <Trash2 size={14} className="text-red-400 cursor-pointer hover:text-red-500" />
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
                  ))}
                </AnimatePresence>

                {group === 'Today' && isExpanded && (
                  <tr className="border-t border-outline-variant/10">
                    <td className="py-3 pl-4" colSpan={8}>
                      <button className="text-primary text-sm flex items-center gap-1 font-semibold hover:bg-primary/5 px-2 py-1 rounded transition-colors">
                        <Plus size={18} /> Add
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            );
          })}
        </table>
      </main>

      {/* Footer */}
      <footer className="h-10 bg-gradient-to-r from-green-50 to-surface-container-lowest border-t border-outline-variant/20 flex items-center justify-between px-6 fixed bottom-0 left-0 right-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
            <Leaf size={12} className="text-white fill-current" />
          </div>
          <span className="text-[10px] font-bold text-primary tracking-wider uppercase">G SOLVE V 0.1</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-primary uppercase">JANET JAMES</span>
          <img 
            alt="Profile" 
            className="w-6 h-6 rounded-full border border-surface-container-lowest shadow-sm" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy_iJ72AYRKg1b0HwLfQsOAkho1nDRw6hck_NgLpEa-0vVLYhwZIpQsMxz8x0IyP2WBaOLQCyYOARb-qs-0ZdcJGSpqlKofSdfjF4uj31hca8tWCgjAygjbpeTUWexBEXqo7YQZckxSyUOYqn72ubXqnkOHpS8xLxZzSG2Zg9_hi5qZJZxfz_FYVedbbEPWxdFAUdGm2g0QqJIc92nFhnDGLbn5roYgCT1yD7kKG3GdpNOIYegi8AazxH_rwV-XX4a5uP0Y3XZmZo"
            referrerPolicy="no-referrer"
          />
        </div>
      </footer>
    </div>
  );
}
