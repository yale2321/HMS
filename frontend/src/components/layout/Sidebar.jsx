import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Stethoscope, Calendar, FileText, Activity, 
  Pill, FlaskConical, CreditCard, Box, BarChart3, Bell, Settings, LogOut 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// 1. Define every menu item and who is allowed to see it
const menuItems = [
  { name: 'Overview', icon: LayoutDashboard, path: '/dashboard', roles: ['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST', 'PHARMACIST', 'LAB_TECHNICIAN', 'ACCOUNTANT', 'PATIENT'] },
  { section: 'CLINICAL', roles: ['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST'] },
  { name: 'Patients', icon: Users, path: '/patients', roles: ['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST'] },
  { name: 'Doctors', icon: Stethoscope, path: '/doctors', roles: ['SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST', 'PATIENT'] },
  { name: 'Appointments', icon: Calendar, path: '/appointments', roles: ['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST'] },
  { name: 'Medical records', icon: FileText, path: '/medical-records', roles: ['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE'] },
  { name: 'OPD & IPD', icon: Activity, path: '/ipd', roles: ['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST'] },
  { section: 'OPERATIONS', roles: ['SUPER_ADMIN', 'ADMIN', 'PHARMACIST', 'LAB_TECHNICIAN', 'ACCOUNTANT'] },
  { name: 'Pharmacy', icon: Pill, path: '/pharmacy', roles: ['SUPER_ADMIN', 'ADMIN', 'PHARMACIST'] },
  { name: 'Laboratory', icon: FlaskConical, path: '/laboratory', roles: ['SUPER_ADMIN', 'ADMIN', 'LAB_TECHNICIAN', 'DOCTOR'] },
  { name: 'Billing & payments', icon: CreditCard, path: '/billing', roles: ['SUPER_ADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { name: 'Inventory', icon: Box, path: '/inventory', roles: ['SUPER_ADMIN', 'ADMIN'] },
  { section: 'INSIGHTS', roles: ['SUPER_ADMIN', 'ADMIN'] },
  { name: 'Reports', icon: BarChart3, path: '/reports', roles: ['SUPER_ADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { name: 'Settings', icon: Settings, path: '/settings', roles: ['SUPER_ADMIN', 'ADMIN'] },
];

const Sidebar = () => {
  const { logout, user } = useAuth();

  return (
    <aside className="w-64 bg-brand-sidebar text-slate-300 h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 flex items-center gap-3 border-b border-slate-700">
        <div className="w-10 h-10 bg-brand-teal rounded-xl flex items-center justify-center text-white font-bold text-xl">M</div>
        <div>
          <h1 className="text-white font-bold text-lg leading-tight">MediCore</h1>
          <p className="text-xs text-slate-400">HOSPITAL OS</p>
        </div>
      </div>

      <div className="flex-1 py-4 px-3 space-y-1">
        {menuItems.map((item, index) => {
          // 2. THE MAGIC: Check if the logged-in user's role is allowed to see this item
          if (item.roles && !item.roles.includes(user?.role)) {
            return null; // Hide it completely
          }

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
                  isActive ? 'bg-brand-primary text-white' : 'hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <item.icon size={18} />
              <span className="text-sm font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </div>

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
        <button onClick={logout} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors w-full">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;