import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, LayoutGrid, LayoutList, Calendar, SlidersHorizontal, FileText, FileSpreadsheet } from 'lucide-react';
import { getDynamicDateRange } from '../utils/dateUtils';

interface FilterBarProps {
  onViewChange?: (view: 'grid' | 'list' | 'calendar') => void;
  currentView?: 'grid' | 'list' | 'calendar';
  onCreateMeeting?: () => void;
}

const FilterBar = ({ 
  onViewChange,
  currentView = 'grid',
  onCreateMeeting
}: FilterBarProps) => {
  const [dateRange, setDateRange] = useState('');

  useEffect(() => {
    const { displayText } = getDynamicDateRange();
    setDateRange(displayText);
  }, []);

  return (
    <div className="px-8 py-6 flex items-center justify-between bg-surface">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onViewChange?.('grid')}
            className={`p-1.5 border rounded ${currentView === 'grid' ? 'border-primary bg-primary/5 text-primary' : 'text-on-surface-variant/40 hover:bg-surface-container-low'}`}
          >
            <LayoutGrid size={20} />
          </button>
          <button 
            onClick={() => onViewChange?.('list')}
            className={`p-1.5 border rounded ${currentView === 'list' ? 'border-primary bg-primary/5 text-primary' : 'text-on-surface-variant/40 hover:bg-surface-container-low'}`}
          >
            <LayoutList size={20} />
          </button>
          <button 
            onClick={() => onViewChange?.('calendar')}
            className={`p-1.5 border rounded ${currentView === 'calendar' ? 'border-primary bg-primary/5 text-primary' : 'text-on-surface-variant/40 hover:bg-surface-container-low'}`}
          >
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
          <span className="text-sm font-semibold text-on-surface">{dateRange}</span>
          <ChevronRight size={20} className="text-on-surface-variant/40 cursor-pointer hover:text-primary transition-colors" />
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onCreateMeeting}
            className="text-primary font-bold text-sm hover:underline"
          >
            Create Meeting
          </button>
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
  );
};

export default FilterBar;
