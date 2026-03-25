import { Leaf } from 'lucide-react';

interface FooterProps {
  userName?: string;
  userAvatar?: string;
  version?: string;
}


const Footer = ({ 
  userName = "JANET JAMES",
  userAvatar = "https://lh3.googleusercontent.com/aida-public/AB6AXuBy_iJ72AYRKg1b0HwLfQsOAkho1nDRw6hck_NgLpEa-0vVLYhwZIpQsMxz8x0IyP2WBaOLQCyYOARb-qs-0ZdcJGSpqlKofSdfjF4uj31hca8tWCgjAygjbpeTUWexBEXqo7YQZckxSyUOYqn72ubXqnkOHpS8xLxZzSG2Zg9_hi5qZJZxfz_FYVedbbEPWxdFAUdGm2g0QqJIc92nFhnDGLbn5roYgCT1yD7kKG3GdpNOIYegi8AazxH_rwV-XX4a5uP0Y3XZmZo",
  version = "G SOLVE V 0.1"
}: FooterProps) => {
  return (
    <footer className="h-10 bg-gradient-to-r from-green-50 to-surface-container-lowest border-t border-outline-variant/20 flex items-center justify-between px-6 fixed bottom-0 left-0 right-0 z-20">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
          <Leaf size={12} className="text-white fill-current" />
        </div>
        <span className="text-[10px] font-bold text-primary tracking-wider uppercase">{version}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold text-primary uppercase">{userName}</span>
        <img 
          alt="Profile" 
          className="w-6 h-6 rounded-full border border-surface-container-lowest shadow-sm" 
          src={userAvatar}
          referrerPolicy="no-referrer"
        />
      </div>
    </footer>
  );
};

export default Footer;
