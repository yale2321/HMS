import { useState, useEffect } from 'react';
import { Search, Plus, Stethoscope } from 'lucide-react';
import api from '../../services/api'; // We haven't built the backend /doctors route yet, but the UI is ready!

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);

  // Note: This will fail until you build the /api/v1/doctors backend route, 
  // but the UI will render properly.
  useEffect(() => {
    api.get('/doctors')
      .then(res => setDoctors(res.data.data))
      .catch(() => console.log("Doctor API not built yet"));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p>
          <h1 className="text-3xl font-bold text-brand-text">Doctors</h1>
          <p className="text-brand-muted mt-1">Manage medical specialists and their availability.</p>
        </div>
        <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700">
          <Plus size={16} /> Add Doctor
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <div className="p-4 border-b border-brand-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input type="text" placeholder="Search doctors..." className="pl-10 pr-4 py-2 border border-brand-border rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
          </div>
        </div>

        <div className="overflow-x-auto">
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
              {doctors.length === 0 ? (
                <tr><td colSpan="4" className="p-8 text-center text-brand-muted flex flex-col items-center justify-center">
                  <Stethoscope size={40} className="text-brand-border mb-2" />
                  Doctor API is not connected yet.
                </td></tr>
              ) : (
                doctors.map((doc) => (
                  <tr key={doc.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                    <td className="p-4 font-medium text-brand-text">Dr. {doc.user.firstName} {doc.user.lastName}</td>
                    <td className="p-4 text-brand-muted">{doc.specialization}</td>
                    <td className="p-4">{doc.department.name}</td>
                    <td className="p-4 font-medium">${Number(doc.consultationFee).toFixed(2)}</td>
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

export default DoctorList;