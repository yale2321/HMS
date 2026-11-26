import { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';

const BillingDashboard = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/billing/invoices')
      .then(res => setInvoices(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">OPERATIONS</p>
          <h1 className="text-3xl font-bold text-brand-text">Billing & Payments</h1>
          <p className="text-brand-muted mt-1">Create invoices, receive payments, and manage revenue.</p>
        </div>
        <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700">
          <Plus size={16} /> Create Invoice
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <div className="p-4 border-b border-brand-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input type="text" placeholder="Search invoice number..." className="pl-10 pr-4 py-2 border border-brand-border rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-sm text-brand-muted">
                <th className="p-4 font-medium">Invoice No.</th>
                <th className="p-4 font-medium">Patient</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center text-brand-muted">Loading...</td></tr>
              ) : invoices.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-brand-muted">No invoices found.</td></tr>
              ) : (
                invoices.map((inv) => (
                  <tr key={inv.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                    <td className="p-4 font-medium text-brand-text">{inv.invoiceNumber}</td>
                    <td className="p-4">{inv.patient.user.firstName} {inv.patient.user.lastName}</td>
                    <td className="p-4">{new Date(inv.createdAt).toLocaleDateString()}</td>
                    <td className="p-4 font-medium">${Number(inv.totalAmount).toFixed(2)}</td>
                    <td className="p-4"><StatusBadge status={inv.status} /></td>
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

export default BillingDashboard;