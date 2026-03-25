import { Menu, Leaf, Clock, Info, Filter, ChevronDown, Search, Bell } from 'lucide-react';

const Header = () => {
  return (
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
          <ChevronDown size={14} className="text-on-surface-variant/40" />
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
  );
};

export default Header;
