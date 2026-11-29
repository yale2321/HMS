import { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';

const IPDList = () => {
  const [admissions, setAdmissions] = useState([]);

  useEffect(() => {
    api.get('/ipd/admissions').then(res => setAdmissions(res.data.data)).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div><p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p><h1 className="text-3xl font-bold text-brand-text">OPD & IPD</h1><p className="text-brand-muted mt-1">Manage admitted patients and bed allocations.</p></div>
      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead><tr className="border-b border-brand-border text-sm text-brand-muted"><th className="p-4 font-medium">Patient</th><th className="p-4 font-medium">Ward/Bed</th><th className="p-4 font-medium">Doctor</th><th className="p-4 font-medium">Admission Date</th><th className="p-4 font-medium">Status</th></tr></thead>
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
    </div>
  );
};
export default IPDList;