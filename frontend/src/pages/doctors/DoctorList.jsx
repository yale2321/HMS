import { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]); // <-- NEW
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { user } = useAuth(); 

  const canAddDoctor = ['SUPER_ADMIN', 'ADMIN'].includes(user?.role);

  const fetchData = async () => {
    try {
      const [docRes, deptRes] = await Promise.all([
        api.get('/doctors'),
        api.get('/departments') // <-- Fetch departments
      ]);
      setDoctors(docRes.data.data);
      setDepartments(deptRes.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const onSubmit = async (data) => {
    try {
      // Ensure numbers are formatted correctly
      const payload = { 
        ...data, 
        consultationFee: parseFloat(data.consultationFee) 
      };
      
      await api.post('/doctors', payload);
      toast.success('Doctor added successfully');
      setIsModalOpen(false);
      reset();
      fetchData(); 
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add doctor');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p>
          <h1 className="text-3xl font-bold text-brand-text">Doctors</h1>
          <p className="text-brand-muted mt-1">Manage medical specialists.</p>
        </div>
        
        {canAddDoctor && (
          <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700">
            <Plus size={16} /> Add Doctor
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <div className="p-4 border-b border-brand-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input type="text" placeholder="Search doctors..." className="pl-10 pr-4 py-2 border border-brand-border rounded-lg text-sm w-80 focus:outline-none" />
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-brand-border text-sm text-brand-muted">
              <th className="p-4 font-medium">Doctor Name</th>
              <th className="p-4 font-medium">Specialization</th>
              <th className="p-4 font-medium">Department</th>
              <th className="p-4 font-medium">Fee</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doc) => (
              <tr key={doc.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                <td className="p-4 font-medium text-brand-text">Dr. {doc.user.firstName} {doc.user.lastName}</td>
                <td className="p-4 text-brand-muted">{doc.specialization}</td>
                <td className="p-4">{doc.department.name}</td>
                <td className="p-4 font-medium">${Number(doc.consultationFee).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {canAddDoctor && (
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Doctor">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm mb-1">First Name</label><input {...register('firstName', { required: true })} className="w-full p-2 border rounded" /></div>
              <div><label className="block text-sm mb-1">Last Name</label><input {...register('lastName', { required: true })} className="w-full p-2 border rounded" /></div>
            </div>
            
            <div><label className="block text-sm mb-1">Email</label><input {...register('email', { required: true })} type="email" className="w-full p-2 border rounded" /></div>
            <div><label className="block text-sm mb-1">Password</label><input {...register('password', { required: true })} type="password" className="w-full p-2 border rounded" placeholder="Min 6 characters" /></div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Department</label>
                {/* NEW: Department Dropdown */}
                <select {...register('departmentId', { required: true })} className="w-full p-2 border rounded bg-white">
                  <option value="">Select Department...</option>
                  {departments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div><label className="block text-sm mb-1">Specialization</label><input {...register('specialization', { required: true })} className="w-full p-2 border rounded" /></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm mb-1">License No.</label><input {...register('licenseNumber', { required: true })} className="w-full p-2 border rounded" /></div>
              <div><label className="block text-sm mb-1">Consultation Fee ($)</label><input {...register('consultationFee', { required: true })} type="number" step="0.01" className="w-full p-2 border rounded" /></div>
            </div>
            
            <div className="flex justify-end gap-3 pt-4 border-t mt-6">
              <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Save Doctor</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
export default DoctorList;