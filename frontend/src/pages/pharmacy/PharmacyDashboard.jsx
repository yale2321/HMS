import { useState, useEffect } from 'react';
import { Pill, Plus, Search } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';

const PharmacyDashboard = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const fetchMedicines = async () => {
    try {
      const res = await api.get('/pharmacy/medicines');
      setMedicines(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMedicines(); }, []);

  const onSubmit = async (data) => {
    try {
      // Convert price to a number
      const payload = { ...data, price: parseFloat(data.price) };
      await api.post('/pharmacy/medicines', payload);
      toast.success('Medicine added to inventory');
      setIsModalOpen(false);
      reset();
      fetchMedicines();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add medicine');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">OPERATIONS</p>
          <h1 className="text-3xl font-bold text-brand-text">Pharmacy</h1>
          <p className="text-brand-muted mt-1">Dispense prescriptions and monitor medicine stock.</p>
        </div>
        {/* FIX: Added onClick to open modal */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={16} /> Add Medicine
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <div className="p-4 border-b border-brand-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input type="text" placeholder="Search medicines..." className="pl-10 pr-4 py-2 border border-brand-border rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-sm text-brand-muted">
                <th className="p-4 font-medium">Medicine Name</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Price</th>
                <th className="p-4 font-medium">Total Stock</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center text-brand-muted">Loading...</td></tr>
              ) : medicines.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-brand-muted">No medicines found.</td></tr>
              ) : (
                medicines.map((med) => {
                  const totalStock = med.batches?.reduce((acc, batch) => acc + batch.stockQuantity, 0) || 0;
                  return (
                    <tr key={med.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                      <td className="p-4 font-medium text-brand-text flex items-center gap-2">
                        <Pill size={16} className="text-brand-teal"/> {med.name}
                      </td>
                      <td className="p-4 text-brand-muted">{med.category}</td>
                      <td className="p-4">${Number(med.price).toFixed(2)}</td>
                      <td className="p-4">{totalStock}</td>
                      <td className="p-4">
                        <StatusBadge status={totalStock > 50 ? 'AVAILABLE' : totalStock > 0 ? 'LOW STOCK' : 'OUT OF STOCK'} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Working Modal for Pharmacy */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Medicine">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Medicine Name</label>
            <input {...register('name')} className="w-full p-2 border rounded" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Category</label>
              <input {...register('category')} className="w-full p-2 border rounded" required />
            </div>
            <div>
              <label className="block text-sm mb-1">Manufacturer</label>
              <input {...register('manufacturer')} className="w-full p-2 border rounded" />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">Price ($)</label>
            <input {...register('price')} type="number" step="0.01" className="w-full p-2 border rounded" required />
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Save Medicine</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PharmacyDashboard;