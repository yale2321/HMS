// import { useState, useEffect } from 'react';
// import { Search, Plus } from 'lucide-react';
// import { useForm } from 'react-hook-form';
// import { toast } from 'react-hot-toast';
// import api from '../../services/api';
// import Modal from '../../components/common/Modal';

// const MedicalRecordList = () => {
//   const [records, setRecords] = useState([]);
//   const [patients, setPatients] = useState([]);
//   const [doctors, setDoctors] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const { register, handleSubmit, reset } = useForm();

//   const fetchData = async () => {
//     try {
//       const [recRes, patRes, docRes] = await Promise.all([
//         api.get('/medical-records'),
//         api.get('/patients'),
//         api.get('/doctors')
//       ]);
//       setRecords(recRes.data.data);
//       setPatients(patRes.data.data.patients);
//       setDoctors(docRes.data.data);
//     } catch (error) { console.error(error); }
//   };

//   useEffect(() => { fetchData(); }, []);

//   // const onSubmit = async (data) => {
//   //   try {
//   //     await api.post('/medical-records', data);
//   //     toast.success('Medical record created');
//   //     setIsModalOpen(false);
//   //     reset();
//   //     fetchData();
//   //   } catch (error) { toast.error('Failed to create record'); }
//   // };






//     const onSubmit = async (data) => {
//     try {
//       // Log the exact data being sent to the backend
//       console.log("Submitting Medical Record:", data);

//       await api.post('/medical-records', data);
//       toast.success('Medical record created');
//       setIsModalOpen(false);
//       reset();
//       fetchData();
//     } catch (error) {
//       // Log the exact error from the backend
//       console.error("Backend Error:", error.response?.data);
//       toast.error(error.response?.data?.message || 'Failed to create record');
//     }
//   };
//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-end">
//         <div><p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p><h1 className="text-3xl font-bold text-brand-text">Medical Records</h1><p className="text-brand-muted mt-1">Patient clinical profiles and treatments.</p></div>
//         <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700"><Plus size={16} /> New Treatment</button>
//       </div>

//       <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
//         <table className="w-full text-left border-collapse">
//           <thead><tr className="border-b border-brand-border text-sm text-brand-muted"><th className="p-4 font-medium">Date</th><th className="p-4 font-medium">Patient</th><th className="p-4 font-medium">Doctor</th><th className="p-4 font-medium">Symptoms</th><th className="p-4 font-medium">Diagnosis</th></tr></thead>
//           <tbody>
//             {records.map((rec) => (
//               <tr key={rec.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
//                 <td className="p-4">{new Date(rec.visitDate).toLocaleDateString()}</td>
//                 <td className="p-4 font-medium text-brand-text">{rec.patient.user.firstName} {rec.patient.user.lastName}</td>
//                 <td className="p-4 text-brand-muted">Dr. {rec.doctor.user.lastName}</td>
//                 <td className="p-4">{rec.symptoms}</td>
//                 <td className="p-4"><span className="bg-blue-50 text-brand-primary px-2 py-1 rounded text-xs">{rec.diagnosis}</span></td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Treat Patient (New Record)">
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <div>
//             <label className="block text-sm mb-1">Patient</label>
//             <select {...register('patientId')} className="w-full p-2 border rounded bg-white" required>
//               <option value="">Select Patient...</option>
//               {patients.map(p => <option key={p.id} value={p.id}>{p.user.firstName} {p.user.lastName} ({p.patientNumber})</option>)}
//             </select>
//           </div>
//           {/* <div>
//             <label className="block text-sm mb-1">Attending Doctor</label>
//             <select {...register('doctorId')} className="w-full p-2 border rounded bg-white" required>
//               <option value="">Select Doctor...</option>
//               {doctors.map(d => <option key={d.id} value={d.id}>Dr. {d.user.firstName} {d.user.lastName}</option>)}
//             </select>
//           </div> */}
//                     <div>
//             <label className="block text-sm mb-1">Attending Doctor</label>
//             <select {...register('doctorId')} className="w-full p-2 border rounded bg-white" required>
//               <option value="">Select Doctor...</option>
//               {doctors.map(d => (
//                 <option key={d.id} value={d.id}>
//                   {/* Remove the hardcoded "Dr." if it already exists in the name */}
//                   {d.user.firstName.startsWith('Dr.') ? '' : 'Dr. '} 
//                   {d.user.firstName} {d.user.lastName}
//                 </option>
//               ))}
//             </select>
//           </div>







//           <div><label className="block text-sm mb-1">Symptoms</label><input {...register('symptoms')} className="w-full p-2 border rounded" required /></div>
//           <div><label className="block text-sm mb-1">Diagnosis</label><input {...register('diagnosis')} className="w-full p-2 border rounded" required /></div>
//           <div><label className="block text-sm mb-1">Treatment Plan</label><input {...register('treatment')} className="w-full p-2 border rounded" required /></div>
          
//           <div className="flex justify-end gap-3 pt-4 border-t mt-6">
//             <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
//             <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Save Record</button>
//           </div>
//         </form>
//       </Modal>
//     </div>
//   );
// };
// export default MedicalRecordList;


import { useState, useEffect } from 'react';
import { Plus, Search, FlaskConical } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import Modal from '../../components/common/Modal';

const MedicalRecordList = () => {
  const [records, setRecords] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [tests, setTests] = useState([]); // Store available lab tests
  
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [isLabModalOpen, setIsLabModalOpen] = useState(false); // New state for Lab modal
  
  const { register: recordForm, handleSubmit: handleRecordSubmit, reset: resetRecord } = useForm();
  const { register: labForm, handleSubmit: handleLabSubmit, reset: resetLab } = useForm();

  const fetchData = async () => {
    try {
      const [recRes, patRes, docRes, testRes] = await Promise.all([
        api.get('/medical-records'),
        api.get('/patients'),
        api.get('/doctors'),
        api.get('/laboratory/tests') // Fetch available tests
      ]);
      setRecords(recRes.data.data);
      setPatients(patRes.data.data.patients);
      setDoctors(docRes.data.data);
      setTests(testRes.data.data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { fetchData(); }, []);

  // Submit New Treatment Record
  const onRecordSubmit = async (data) => {
    try {
      await api.post('/medical-records', data);
      toast.success('Medical record created');
      setIsRecordModalOpen(false);
      resetRecord();
      fetchData();
    } catch (error) { toast.error('Failed to create record'); }
  };

  // Submit Lab Test Request
  const onLabSubmit = async (data) => {
    try {
      await api.post('/laboratory/requests', data);
      toast.success('Lab test ordered successfully');
      setIsLabModalOpen(false);
      resetLab();
      // Note: The test will now appear in the Lab Technician's queue!
    } catch (error) { 
      toast.error(error.response?.data?.message || 'Failed to order lab test'); 
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">CLINICAL</p>
          <h1 className="text-3xl font-bold text-brand-text">Medical Records</h1>
          <p className="text-brand-muted mt-1">Patient clinical profiles and treatments.</p>
        </div>
        <div className="flex gap-3">
          {/* NEW BUTTON: Order Lab Test */}
          <button onClick={() => setIsLabModalOpen(true)} className="px-4 py-2 bg-white border border-brand-border text-brand-text rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
            <FlaskConical size={16} className="text-brand-teal"/> Order Lab Test
          </button>
          <button onClick={() => setIsRecordModalOpen(true)} className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700">
            <Plus size={16} /> New Treatment
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-brand-border text-sm text-brand-muted">
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Patient</th>
              <th className="p-4 font-medium">Doctor</th>
              <th className="p-4 font-medium">Symptoms</th>
              <th className="p-4 font-medium">Diagnosis</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec) => (
              <tr key={rec.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                <td className="p-4">{new Date(rec.visitDate).toLocaleDateString()}</td>
                <td className="p-4 font-medium text-brand-text">{rec.patient.user.firstName} {rec.patient.user.lastName}</td>
                <td className="p-4 text-brand-muted">Dr. {rec.doctor.user.lastName}</td>
                <td className="p-4">{rec.symptoms}</td>
                <td className="p-4"><span className="bg-blue-50 text-brand-primary px-2 py-1 rounded text-xs">{rec.diagnosis}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal: New Treatment */}
      <Modal isOpen={isRecordModalOpen} onClose={() => setIsRecordModalOpen(false)} title="Treat Patient (New Record)">
        <form onSubmit={handleRecordSubmit(onRecordSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Patient</label>
            <select {...recordForm('patientId')} className="w-full p-2 border rounded bg-white" required>
              <option value="">Select Patient...</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.user.firstName} {p.user.lastName}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Attending Doctor</label>
            <select {...recordForm('doctorId')} className="w-full p-2 border rounded bg-white" required>
              <option value="">Select Doctor...</option>
              {doctors.map(d => <option key={d.id} value={d.id}>Dr. {d.user.firstName} {d.user.lastName}</option>)}
            </select>
          </div>
          <div><label className="block text-sm mb-1">Symptoms</label><input {...recordForm('symptoms')} className="w-full p-2 border rounded" required /></div>
          <div><label className="block text-sm mb-1">Diagnosis</label><input {...recordForm('diagnosis')} className="w-full p-2 border rounded" required /></div>
          <div><label className="block text-sm mb-1">Treatment Plan</label><input {...recordForm('treatment')} className="w-full p-2 border rounded" required /></div>
          
          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button type="button" onClick={() => setIsRecordModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Save Record</button>
          </div>
        </form>
      </Modal>

      {/* NEW Modal: Order Lab Test */}
      <Modal isOpen={isLabModalOpen} onClose={() => setIsLabModalOpen(false)} title="Order Lab Test">
        <form onSubmit={handleLabSubmit(onLabSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Patient</label>
            <select {...labForm('patientId')} className="w-full p-2 border rounded bg-white" required>
              <option value="">Select Patient...</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.user.firstName} {p.user.lastName}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Requesting Doctor</label>
            <select {...labForm('doctorId')} className="w-full p-2 border rounded bg-white" required>
              <option value="">Select Doctor...</option>
              {doctors.map(d => <option key={d.id} value={d.id}>Dr. {d.user.firstName} {d.user.lastName}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Select Lab Test</label>
            <select {...labForm('testId')} className="w-full p-2 border rounded bg-white" required>
              <option value="">Select Test...</option>
              {tests.map(t => <option key={t.id} value={t.id}>{t.name} - ${t.price}</option>)}
            </select>
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button type="button" onClick={() => setIsLabModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-teal text-white rounded hover:bg-teal-700">Send to Lab</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default MedicalRecordList;