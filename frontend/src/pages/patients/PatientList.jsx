import { useState, useEffect } from 'react';
import api from '../../services/api';

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  
  useEffect(() => {
    api.get('/patients').then(res => setPatients(res.data.data.patients)).catch(console.error);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-brand-border p-6">
      <h1 className="text-2xl font-bold mb-4">Patient Directory</h1>
      <table className="w-full text-left">
        <thead className="border-b">
          <tr><th className="p-3">ID</th><th className="p-3">Name</th><th className="p-3">Blood Group</th></tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id} className="border-b">
              <td className="p-3">{p.patientNumber}</td>
              <td className="p-3">{p.user.firstName} {p.user.lastName}</td>
              <td className="p-3">{p.bloodGroup}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default PatientList;