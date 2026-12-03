import { useState, useEffect } from 'react';
import { Plus, Bed as BedIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext'; // Make sure this path is correct

const IPDList = () => {
  const [admissions, setAdmissions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [beds, setBeds] = useState([]);
  const [wards, setWards] = useState([]);
  
  const [isAdmitModalOpen, setIsAdmitModalOpen] = useState(false);
  const [isBedModalOpen, setIsBedModalOpen] = useState(false);
  
  const { register: admitForm, handleSubmit: handleAdmit, reset: resetAdmit } = useForm();
  const { register: bedForm, handleSubmit: handleBed, reset: resetBed } = useForm();
  
  const { user } = useAuth(); // Get the logged-in user

  // ROLE-BASED PERMISSIONS
  const canAddBed = ['SUPER_ADMIN', 'ADMIN'].includes(user?.role);
  const canAdmit = ['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'RECEPTIONIST', 'NURSE'].includes(user?.role);

  const fetchData = async () => {
    try {
      const [admRes, patRes, docRes, bedRes, wardRes] = await Promise.all([
        api.get('/ipd/admissions'),
        api.get('/patients'),
        api.get('/doctors'),
        api.get('/ipd/beds'),
        api.get('/ipd/wards')
      ]);
      setAdmissions(admRes.data.data);
      setPatients(patRes.data.data.patients);
      setDoctors(docRes.data.data);
      setBeds(bedRes.data.data);
      setWards(wardRes.data.data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { fetchData(); }, []);

  const onAdmit = async (data) => {
    try {
      await api.post('/ipd/admissions', data);
      toast.success('Patient admitted successfully');
      setIsAdmitModalOpen(false); resetAdmit(); fetchData();
    } catch (error) { toast.error(error.response?.data?.message || 'Failed to admit'); }
  };

  const onAddBed = async (data) => {
    try {
      await api.post('/ipd/beds', data); 
      toast.success('New bed added to inventory');
      setIsBedModalOpen(false); resetBed(); fetchData();
    } catch (error) { toast.error('Failed to add bed'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p>
          <h1 className="text-3xl font-bold text-brand-text">OPD & IPD</h1>
          <p className="text-brand-muted mt-1">Manage admitted patients and bed allocations.</p>
        </div>
        <div className="flex gap-3">
          
          {/* ONLY ADMINS CAN SEE ADD BED BUTTON */}
          {canAddBed && (
            <button onClick={() => setIsBedModalOpen(true)} className="px-4 py-2 bg-white border border-brand-border text-brand-text rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
              <BedIcon size={16} /> Add Bed
            </button>
          )}

          {/* CLINICAL STAFF CAN SEE ADMIT PATIENT BUTTON */}
          {canAdmit && (
            <button onClick={() => setIsAdmitModalOpen(true)} className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700">
              <Plus size={16} /> Admit Patient
            </button>
          )}
          
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-brand-border text-sm text-brand-muted">
              <th className="p-4 font-medium">Patient</th>
              <th className="p-4 font-medium">Ward/Bed</th>
              <th className="p-4 font-medium">Doctor</th>
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {admissions.map((adm) => (
              <tr key={adm.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                <td className="p-4 font-medium text-brand-text">{adm.patient.user.firstName} {adm.patient.user.lastName}</td>
                <td className="p-4">{adm.bed.ward.name} - {adm.bed.bedNumber}</td>
                <td className="p-4 text-brand-muted">Dr. {adm.doctor.user.lastName}</td>
                <td className="p-4">{new Date(adm.admissionDate).toLocaleDateString()}</td>
                <td className="p-4"><StatusBadge status={adm.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal: Admit Patient */}
      {canAdmit && (
        <Modal isOpen={isAdmitModalOpen} onClose={() => setIsAdmitModalOpen(false)} title="Admit Patient (IPD)">
          <form onSubmit={handleAdmit(onAdmit)} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Patient</label>
              <select {...admitForm('patientId')} className="w-full p-2 border rounded bg-white" required>
                <option value="">Select Patient...</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.user.firstName} {p.user.lastName}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Attending Doctor</label>
              <select {...admitForm('doctorId')} className="w-full p-2 border rounded bg-white" required>
                <option value="">Select Doctor...</option>
                {doctors.map(d => <option key={d.id} value={d.id}>Dr. {d.user.firstName} {d.user.lastName}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Assign Bed</label>
              <select {...admitForm('bedId')} className="w-full p-2 border rounded bg-white" required>
                <option value="">Select Available Bed...</option>
                {beds.map(b => <option key={b.id} value={b.id}>{b.ward.name} - Bed {b.bedNumber}</option>)}
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t mt-6">
              <button type="button" onClick={() => setIsAdmitModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Confirm Admission</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Modal: Add New Bed */}
      {canAddBed && (
        <Modal isOpen={isBedModalOpen} onClose={() => setIsBedModalOpen(false)} title="Add New Bed">
          <form onSubmit={handleBed(onAddBed)} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Select Ward</label>
              <select {...bedForm('wardId')} className="w-full p-2 border rounded bg-white" required>
                <option value="">Select a Ward...</option>
                {wards.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Bed Number</label>
              <input {...bedForm('bedNumber')} placeholder="e.g., A-04 or ICU-2" className="w-full p-2 border rounded" required />
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t mt-6">
              <button type="button" onClick={() => setIsBedModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-brand-teal text-white rounded hover:bg-teal-700">Save Bed</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default IPDList;