import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Search, Plus, Filter, Download } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';

const patientSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  dob: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  bloodGroup: z.string().optional(),
});

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(patientSchema)
  });

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/patients?search=${search}`);
      setPatients(res.data.data.patients);
    } catch (error) {
      toast.error('Failed to fetch patients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchPatients();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  const onSubmit = async (data) => {
    try {
      await api.post('/patients', data);
      toast.success('Patient registered successfully');
      setIsModalOpen(false);
      reset();
      fetchPatients();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p>
          <h1 className="text-3xl font-bold text-brand-text">Patients</h1>
          <p className="text-brand-muted mt-1">Manage patient registrations and profiles.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-brand-border rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
            <Download size={16} /> Export
          </button>
          {/* THIS BUTTON OPENS THE MODAL */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700"
          >
            <Plus size={16} /> New Patient
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        {/* Toolbar */}
        <div className="p-4 border-b border-brand-border flex justify-between items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search patients..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-brand-border rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
          <button className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-text">
            <Filter size={16} /> Filter
          </button>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-sm text-brand-muted">
                <th className="p-4 font-medium">Patient ID</th>
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Gender</th>
                <th className="p-4 font-medium">Blood Group</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center text-brand-muted">Loading patients...</td></tr>
              ) : patients.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-brand-muted">No patients found.</td></tr>
              ) : (
                patients.map((patient) => (
                  <tr key={patient.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                    <td className="p-4 font-medium text-brand-text">{patient.patientNumber}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-brand-primary flex items-center justify-center font-bold text-xs">
                          {patient.user.firstName[0]}{patient.user.lastName[0]}
                        </div>
                        <span>{patient.user.firstName} {patient.user.lastName}</span>
                      </div>
                    </td>
                    <td className="p-4 capitalize">{patient.gender.toLowerCase()}</td>
                    <td className="p-4">{patient.bloodGroup || 'N/A'}</td>
                    <td className="p-4"><StatusBadge status="ACTIVE" /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Patient Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register New Patient">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">First Name</label>
              <input {...register('firstName')} className="w-full p-2 border border-brand-border rounded-lg" />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Last Name</label>
              <input {...register('lastName')} className="w-full p-2 border border-brand-border rounded-lg" />
              {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input {...register('email')} type="email" className="w-full p-2 border border-brand-border rounded-lg" />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input {...register('password')} type="password" className="w-full p-2 border border-brand-border rounded-lg" />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Date of Birth</label>
              <input {...register('dob')} type="date" className="w-full p-2 border border-brand-border rounded-lg" />
              {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Gender</label>
              <select {...register('gender')} className="w-full p-2 border border-brand-border rounded-lg bg-white">
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Blood Group</label>
              <input {...register('bloodGroup')} placeholder="e.g. O+" className="w-full p-2 border border-brand-border rounded-lg" />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-brand-border mt-6">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-brand-border rounded-lg font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded-lg font-medium hover:bg-blue-700">Save Patient</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PatientList;