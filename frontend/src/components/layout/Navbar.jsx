import { Search, Bell, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-brand-border flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center text-sm text-brand-muted">
        <span className="hover:text-brand-text cursor-pointer">St. Joseph Medical Center</span>
        <span className="mx-2">{'>'}</span>
        <span className="text-brand-text font-medium">Overview</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
          <input 
            type="text" 
            placeholder="Search patients, records, invoices..." 
            className="pl-10 pr-4 py-2 bg-brand-bg border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 w-80"
          />
        </div>

        <button className="relative text-brand-muted hover:text-brand-text">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-danger rounded-full"></span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-brand-teal text-white flex items-center justify-center text-sm font-bold">
            {user?.firstName?.charAt(0)}
          </div>
          <div className="hidden md:block text-sm">
            <p className="font-medium text-brand-text leading-none">{user?.firstName} {user?.lastName}</p>
            <p className="text-brand-muted text-xs capitalize">{user?.role?.replace('_', ' ').toLowerCase()}</p>
          </div>
          <ChevronDown size={16} className="text-brand-muted" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;