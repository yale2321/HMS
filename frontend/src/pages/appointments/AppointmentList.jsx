import { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { register, handleSubmit, reset } = useForm();

  const fetchData = async () => {
    try {
      const [aptRes, patRes, docRes] = await Promise.all([
        api.get('/appointments'),
        api.get('/patients'),
        api.get('/doctors')
      ]);
      setAppointments(aptRes.data.data);
      setPatients(patRes.data.data.patients);
      setDoctors(docRes.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const onSubmit = async (data) => {
    try {
      await api.post('/appointments', data);
      toast.success('Appointment scheduled');
      setIsModalOpen(false);
      reset();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to schedule');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div><p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p><h1 className="text-3xl font-bold text-brand-text">Appointments</h1><p className="text-brand-muted mt-1">Manage patient appointments.</p></div>
        {/* THIS IS THE FIX: The button now opens the modal */}
        <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700"><Plus size={16} /> New Appointment</button>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead><tr className="border-b border-brand-border text-sm text-brand-muted"><th className="p-4 font-medium">Patient</th><th className="p-4 font-medium">Doctor</th><th className="p-4 font-medium">Date & Time</th><th className="p-4 font-medium">Reason</th><th className="p-4 font-medium">Status</th></tr></thead>
          <tbody>
            {appointments.map((apt) => (
              <tr key={apt.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                <td className="p-4 font-medium text-brand-text">{apt.patient.user.firstName} {apt.patient.user.lastName}</td>
                <td className="p-4">Dr. {apt.doctor.user.firstName} {apt.doctor.user.lastName}</td>
                <td className="p-4">{new Date(apt.dateTime).toLocaleDateString()}</td>
                <td className="p-4 text-brand-muted">{apt.reason}</td>
                <td className="p-4"><StatusBadge status={apt.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Appointment">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Patient</label>
            <select {...register('patientId')} className="w-full p-2 border rounded bg-white" required>
              <option value="">Select Patient...</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.user.firstName} {p.user.lastName} ({p.patientNumber})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Doctor</label>
            <select {...register('doctorId')} className="w-full p-2 border rounded bg-white" required>
              <option value="">Select Doctor...</option>
              {doctors.map(d => <option key={d.id} value={d.id}>Dr. {d.user.firstName} {d.user.lastName} ({d.specialization})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Date & Time</label>
            <input {...register('dateTime')} type="datetime-local" className="w-full p-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm mb-1">Reason</label>
            <input {...register('reason')} className="w-full p-2 border rounded" required />
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Schedule</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default AppointmentList;