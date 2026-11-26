import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Stethoscope, Calendar, FileText, Activity, 
  Pill, FlaskConical, CreditCard, Box, BarChart3, Bell, Settings, LogOut 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const menuItems = [
  { name: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
  { section: 'CLINICAL' },
  { name: 'Patients', icon: Users, path: '/patients' },
  { name: 'Doctors', icon: Stethoscope, path: '/doctors' },
  { name: 'Appointments', icon: Calendar, path: '/appointments' },
  { name: 'Medical records', icon: FileText, path: '/medical-records' },
  { name: 'OPD & IPD', icon: Activity, path: '/ipd' },
  { section: 'OPERATIONS' },
  { name: 'Pharmacy', icon: Pill, path: '/pharmacy' },
  { name: 'Laboratory', icon: FlaskConical, path: '/laboratory' },
  { name: 'Billing & payments', icon: CreditCard, path: '/billing' },
  { name: 'Inventory', icon: Box, path: '/inventory' },
  { section: 'INSIGHTS' },
  { name: 'Reports', icon: BarChart3, path: '/reports' },
  { name: 'Notifications', icon: Bell, path: '/notifications' },
  { name: 'Settings', icon: Settings, path: '/settings' },
];

const Sidebar = () => {
  const { logout, user } = useAuth();

  return (
    <aside className="w-64 bg-brand-sidebar text-slate-300 h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
      {/* Logo Area */}
      <div className="p-6 flex items-center gap-3 border-b border-slate-700">
        <div className="w-10 h-10 bg-brand-teal rounded-xl flex items-center justify-center text-white font-bold text-xl">
          M
        </div>
        <div>
          <h1 className="text-white font-bold text-lg leading-tight">MediCore</h1>
          <p className="text-xs text-slate-400">HOSPITAL OS</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-4 px-3 space-y-1">
        {menuItems.map((item, index) => {
          if (item.section) {
            return (
              <div key={index} className="px-3 pt-4 pb-2 text-xs font-semibold text-slate-500 tracking-wider">
                {item.section}
              </div>
            );
          }
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-brand-primary text-white' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <item.icon size={18} />
              <span className="text-sm font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* User Profile Footer */}
      <div className="p-4 border-t border-slate-700 mt-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-brand-teal flex items-center justify-center text-white font-bold">
            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
          </div>
          <div className="flex-1">
            <p className="text-sm text-white font-medium">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role?.replace('_', ' ').toLowerCase()}</p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors w-full"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;