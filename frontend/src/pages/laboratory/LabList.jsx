import { useState, useEffect } from 'react';
import { FlaskConical } from 'lucide-react';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';

const LabList = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    api.get('/laboratory/requests').then(res => setRequests(res.data.data)).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div><p className="text-sm font-semibold text-brand-primary mb-1">OPERATIONS</p><h1 className="text-3xl font-bold text-brand-text">Laboratory</h1><p className="text-brand-muted mt-1">Process test requests and results.</p></div>
      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead><tr className="border-b border-brand-border text-sm text-brand-muted"><th className="p-4 font-medium">Test Name</th><th className="p-4 font-medium">Patient</th><th className="p-4 font-medium">Requested By</th><th className="p-4 font-medium">Status</th></tr></thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                <td className="p-4 font-medium text-brand-text flex items-center gap-2"><FlaskConical size={16} className="text-brand-teal"/> {req.test.name}</td>
                <td className="p-4">{req.patient.user.firstName} {req.patient.user.lastName}</td>
                <td className="p-4 text-brand-muted">Dr. {req.doctor.user.lastName}</td>
                <td className="p-4"><StatusBadge status={req.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default LabList;