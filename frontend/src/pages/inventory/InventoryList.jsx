import { useState, useEffect } from 'react';
import { Box } from 'lucide-react';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';

const InventoryList = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/inventory').then(res => setItems(res.data.data)).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div><p className="text-sm font-semibold text-brand-primary mb-1">OPERATIONS</p><h1 className="text-3xl font-bold text-brand-text">Inventory</h1><p className="text-brand-muted mt-1">Control medical supplies and stock.</p></div>
      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead><tr className="border-b border-brand-border text-sm text-brand-muted"><th className="p-4 font-medium">Item Name</th><th className="p-4 font-medium">Category</th><th className="p-4 font-medium">Quantity</th><th className="p-4 font-medium">Price</th><th className="p-4 font-medium">Status</th></tr></thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                <td className="p-4 font-medium text-brand-text flex items-center gap-2"><Box size={16} className="text-brand-teal"/> {item.name}</td>
                <td className="p-4 text-brand-muted">{item.category}</td>
                <td className="p-4">{item.quantity}</td>
                <td className="p-4">${Number(item.price).toFixed(2)}</td>
                <td className="p-4"><StatusBadge status={item.quantity > item.reorderLevel ? 'AVAILABLE' : 'LOW STOCK'} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default InventoryList;