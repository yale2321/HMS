import { useState, useEffect } from 'react';
import { Search, Plus, Filter } from 'lucide-react';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/appointments')
      .then(res => setAppointments(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p>
          <h1 className="text-3xl font-bold text-brand-text">Appointments</h1>
          <p className="text-brand-muted mt-1">Manage patient appointments and doctor schedules.</p>
        </div>
        <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700">
          <Plus size={16} /> New Appointment
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <div className="p-4 border-b border-brand-border flex justify-between items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input type="text" placeholder="Search appointments..." className="pl-10 pr-4 py-2 border border-brand-border rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
          </div>
          <button className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-text">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-sm text-brand-muted">
                <th className="p-4 font-medium">Patient</th>
                <th className="p-4 font-medium">Doctor</th>
                <th className="p-4 font-medium">Date & Time</th>
                <th className="p-4 font-medium">Reason</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center text-brand-muted">Loading...</td></tr>
              ) : appointments.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-brand-muted">No appointments found.</td></tr>
              ) : (
                appointments.map((apt) => (
                  <tr key={apt.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                    <td className="p-4 font-medium text-brand-text">
                      {apt.patient.user.firstName} {apt.patient.user.lastName}
                    </td>
                    <td className="p-4">Dr. {apt.doctor.user.firstName} {apt.doctor.user.lastName}</td>
                    <td className="p-4">
                      {new Date(apt.dateTime).toLocaleDateString()} at {new Date(apt.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </td>
                    <td className="p-4 text-brand-muted">{apt.reason || 'General Checkup'}</td>
                    <td className="p-4"><StatusBadge status={apt.status} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AppointmentList;