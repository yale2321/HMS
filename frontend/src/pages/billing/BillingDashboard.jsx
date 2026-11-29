import { useState, useEffect } from 'react';
import { Search, Plus, DollarSign } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';

const BillingDashboard = () => {
  const [invoices, setInvoices] = useState([]);
  const [patients, setPatients] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  
  const { register, handleSubmit, reset } = useForm();
  const { register: payRegister, handleSubmit: handlePaySubmit, reset: resetPay } = useForm();

  const fetchData = async () => {
    try {
      const [invRes, patRes] = await Promise.all([api.get('/billing/invoices'), api.get('/patients')]);
      setInvoices(invRes.data.data);
      setPatients(patRes.data.data.patients);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { fetchData(); }, []);

  const onCreateInvoice = async (data) => {
    try {
      const payload = { patientId: data.patientId, items: [{ description: data.description, amount: parseFloat(data.amount), quantity: 1 }] };
      await api.post('/billing/invoices', payload);
      toast.success('Invoice generated');
      setIsModalOpen(false); reset(); fetchData();
    } catch (error) { toast.error('Failed to create invoice'); }
  };

  // --- THE PAYMENT LOGIC ---
  const onProcessPayment = async (data) => {
    try {
      const payload = {
        invoiceId: selectedInvoice.id,
        amount: parseFloat(data.amount),
        method: data.method,
        transactionId: `TXN-${Date.now()}`
      };
      await api.post('/billing/payments', payload);
      toast.success('Payment recorded successfully');
      setIsPayModalOpen(false); resetPay(); fetchData();
    } catch (error) { toast.error('Failed to process payment'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div><p className="text-sm font-semibold text-brand-primary mb-1">OPERATIONS</p><h1 className="text-3xl font-bold text-brand-text">Billing & Payments</h1><p className="text-brand-muted mt-1">Create invoices and receive payments.</p></div>
        <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700"><Plus size={16} /> Create Invoice</button>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead><tr className="border-b border-brand-border text-sm text-brand-muted"><th className="p-4 font-medium">Invoice No.</th><th className="p-4 font-medium">Patient</th><th className="p-4 font-medium">Amount</th><th className="p-4 font-medium">Status</th><th className="p-4 font-medium">Action</th></tr></thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                <td className="p-4 font-medium text-brand-text">{inv.invoiceNumber}</td>
                <td className="p-4">{inv.patient.user.firstName} {inv.patient.user.lastName}</td>
                <td className="p-4 font-medium">${Number(inv.totalAmount).toFixed(2)}</td>
                <td className="p-4"><StatusBadge status={inv.status} /></td>
                <td className="p-4">
                  {inv.status !== 'PAID' && (
                    <button 
                      onClick={() => { setSelectedInvoice(inv); setIsPayModalOpen(true); }}
                      className="text-brand-primary font-medium hover:underline flex items-center gap-1"
                    >
                      <DollarSign size={14}/> Pay Now
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal 1: Create Invoice */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Invoice">
        <form onSubmit={handleSubmit(onCreateInvoice)} className="space-y-4">
          <div><label className="block text-sm mb-1">Patient</label>
            <select {...register('patientId')} className="w-full p-2 border rounded bg-white" required>
              <option value="">Select Patient...</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.user.firstName} {p.user.lastName}</option>)}
            </select>
          </div>
          <div><label className="block text-sm mb-1">Description</label><input {...register('description')} placeholder="Consultation Fee" className="w-full p-2 border rounded" required /></div>
          <div><label className="block text-sm mb-1">Amount ($)</label><input {...register('amount')} type="number" step="0.01" className="w-full p-2 border rounded" required /></div>
          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded">Generate</button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Process Payment */}
      <Modal isOpen={isPayModalOpen} onClose={() => setIsPayModalOpen(false)} title={`Pay Invoice: ${selectedInvoice?.invoiceNumber}`}>
        <form onSubmit={handlePaySubmit(onProcessPayment)} className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <p className="text-sm text-gray-500">Total Amount Due</p>
            <p className="text-2xl font-bold text-brand-text">${selectedInvoice ? Number(selectedInvoice.totalAmount).toFixed(2) : '0.00'}</p>
          </div>
          <div><label className="block text-sm mb-1">Payment Amount ($)</label><input {...payRegister('amount')} type="number" step="0.01" className="w-full p-2 border rounded" required /></div>
          <div><label className="block text-sm mb-1">Payment Method</label>
            <select {...payRegister('method')} className="w-full p-2 border rounded bg-white" required>
              <option value="CASH">Cash</option>
              <option value="CARD">Credit/Debit Card</option>
              <option value="INSURANCE">Insurance</option>
              <option value="BANK_TRANSFER">Bank Transfer</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button type="button" onClick={() => setIsPayModalOpen(false)} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-success text-white rounded hover:bg-green-700">Confirm Payment</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default BillingDashboard;