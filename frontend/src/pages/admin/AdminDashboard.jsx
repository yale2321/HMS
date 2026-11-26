import { useState, useEffect } from 'react';
import { Users, Calendar, Bed, DollarSign } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import StatCard from '../../components/common/StatCard';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard')
      .then(res => setStats(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8">Loading dashboard...</div>;

  // Hardcoded chart data to match the Figma visual
  const chartData = [
    { name: 'Mon', patients: 40, appointments: 24 },
    { name: 'Tue', patients: 30, appointments: 13 },
    { name: 'Wed', patients: 20, appointments: 58 },
    { name: 'Thu', patients: 27, appointments: 39 },
    { name: 'Fri', patients: 18, appointments: 48 },
    { name: 'Sat', patients: 23, appointments: 38 },
    { name: 'Sun', patients: 34, appointments: 43 },
  ];

  const pieData = [
    { name: 'Cardiology', value: 30 },
    { name: 'Neurology', value: 22 },
    { name: 'Pediatrics', value: 18 },
    { name: 'Orthopedics', value: 16 },
    { name: 'Other', value: 14 },
  ];
  const COLORS = ['#2563EB', '#0D9488', '#3B82F6', '#14B8A6', '#CBD5E1'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">SATURDAY, MAY 24</p>
          <h1 className="text-3xl font-bold text-brand-text">Good morning, {stats?.recentPatients?.[0]?.user?.firstName || 'Admin'}</h1>
          <p className="text-brand-muted mt-1">Here's what's happening across your hospital today.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-brand-border rounded-lg text-sm font-medium hover:bg-gray-50">Export report</button>
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-blue-700">+ New appointment</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total patients" value={stats?.totalPatients?.toLocaleString() || '0'} icon={Users} trend={8.2} trendLabel="from last month" iconColor="bg-blue-50 text-brand-primary" />
        <StatCard title="Today's appointments" value={stats?.todayAppointments || '0'} icon={Calendar} trend={18} trendLabel="remaining today" iconColor="bg-teal-50 text-brand-teal" />
        <StatCard title="Available beds" value={stats?.availableBeds || '0'} icon={Bed} trendLabel="72% occupancy" iconColor="bg-purple-50 text-purple-600" />
        <StatCard title="Revenue today" value={`$${Number(stats?.totalRevenue || 0).toLocaleString()}`} icon={DollarSign} trend={12.4} trendLabel="from yesterday" iconColor="bg-orange-50 text-orange-500" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-brand-border shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-brand-text">Patient activity</h3>
              <p className="text-sm text-brand-muted">Visits and appointments in the last 7 days</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                <Tooltip />
                <Line type="monotone" dataKey="patients" stroke="#2563EB" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="appointments" stroke="#0D9488" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-sm">
          <div className="mb-6">
            <h3 className="font-bold text-brand-text">Patients by department</h3>
            <p className="text-sm text-brand-muted">Current distribution</p>
          </div>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={70} outerRadius={90} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-2xl font-bold text-brand-text">{stats?.totalPatients || 0}</span>
              <span className="text-xs text-brand-muted">patients</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;