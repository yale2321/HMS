// import { useState, useEffect } from 'react';
// import { FlaskConical, Search, Edit } from 'lucide-react';
// import { useForm } from 'react-hook-form';
// import { toast } from 'react-hot-toast';
// import api from '../../services/api';
// import StatusBadge from '../../components/common/StatusBadge';
// import Modal from '../../components/common/Modal';
// import { useAuth } from '../../context/AuthContext';

// const LabList = () => {
//   const [requests, setRequests] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedRequest, setSelectedRequest] = useState(null);
  
//   const { register, handleSubmit, reset } = useForm();
//   const { user } = useAuth();

//   // Only Lab Techs, Admins, and Super Admins can update results
//   const canUpdateResult = ['LAB_TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'].includes(user?.role);

//   const fetchRequests = async () => {
//     try {
//       const res = await api.get('/laboratory/requests');
//       setRequests(res.data.data);
//     } catch (error) {
//       console.error(error);
//       toast.error('Failed to fetch lab requests');
//     }
//   };

//   useEffect(() => { fetchRequests(); }, []);

//   const onSubmit = async (data) => {
//     try {
//       await api.put(`/laboratory/requests/${selectedRequest.id}`, {
//         resultData: data.resultData,
//         status: data.status
//       });
//       toast.success('Lab result updated successfully');
//       setIsModalOpen(false);
//       reset();
//       fetchRequests();
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Failed to update result');
//     }
//   };

//   const openUpdateModal = (request) => {
//     setSelectedRequest(request);
//     setIsModalOpen(true);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-end">
//         <div>
//           <p className="text-sm font-semibold text-brand-primary mb-1">OPERATIONS</p>
//           <h1 className="text-3xl font-bold text-brand-text">Laboratory</h1>
//           <p className="text-brand-muted mt-1">Process test requests and results.</p>
//         </div>
//       </div>

//       <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
//         <div className="p-4 border-b border-brand-border">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
//             <input type="text" placeholder="Search requests..." className="pl-10 pr-4 py-2 border border-brand-border rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
//           </div>
//         </div>

//         <table className="w-full text-left border-collapse">
//           <thead>
//             <tr className="border-b border-brand-border text-sm text-brand-muted">
//               <th className="p-4 font-medium">Test Name</th>
//               <th className="p-4 font-medium">Patient</th>
//               <th className="p-4 font-medium">Requested By</th>
//               <th className="p-4 font-medium">Status</th>
//               <th className="p-4 font-medium">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {requests.map((req) => (
//               <tr key={req.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
//                 <td className="p-4 font-medium text-brand-text flex items-center gap-2">
//                   <FlaskConical size={16} className="text-brand-teal"/> {req.test.name}
//                 </td>
//                 <td className="p-4">{req.patient.user.firstName} {req.patient.user.lastName}</td>
//                 <td className="p-4 text-brand-muted">Dr. {req.doctor.user.lastName}</td>
//                 <td className="p-4"><StatusBadge status={req.status} /></td>
//                 <td className="p-4">
//                   {canUpdateResult && req.status !== 'COMPLETED' && (
//                     <button 
//                       onClick={() => openUpdateModal(req)}
//                       className="text-brand-primary font-medium hover:underline flex items-center gap-1"
//                     >
//                       <Edit size={14}/> Update Result
//                     </button>
//                   )}
//                   {req.status === 'COMPLETED' && (
//                     <span className="text-emerald-600 text-xs font-medium">Result Ready</span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Update Result Modal */}
//       <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Update Lab Result">
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <div className="bg-gray-50 p-4 rounded-lg mb-4">
//             <p className="text-sm text-gray-500">Test Name</p>
//             <p className="text-lg font-bold text-brand-text">{selectedRequest?.test?.name}</p>
//             <p className="text-sm text-gray-500 mt-2">Patient: <span className="text-brand-text font-medium">{selectedRequest?.patient?.user?.firstName} {selectedRequest?.patient?.user?.lastName}</span></p>
//           </div>
          
//           <div>
//             <label className="block text-sm mb-1">Test Results (Data)</label>
//             <textarea 
//               {...register('resultData', { required: 'Result data is required' })} 
//               className="w-full p-2 border rounded" 
//               rows="4"
//               placeholder="e.g., WBC: 5.5, RBC: 4.8, Hemoglobin: 14.2"
//               defaultValue={selectedRequest?.resultData || ''}
//             ></textarea>
//           </div>

//           <div>
//             <label className="block text-sm mb-1">Update Status</label>
//             <select {...register('status', { required: true })} className="w-full p-2 border rounded bg-white" defaultValue={selectedRequest?.status}>
//               <option value="PROCESSING">Processing</option>
//               <option value="COMPLETED">Completed</option>
//             </select>
//           </div>
          
//           <div className="flex justify-end gap-3 pt-4 border-t mt-6">
//             <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
//             <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Save Result</button>
//           </div>
//         </form>
//       </Modal>
//     </div>
//   );
// };

// export default LabList;


import { useState, useEffect } from 'react';
import { FlaskConical, Search, Edit, Eye } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';

const LabList = () => {
  const [requests, setRequests] = useState([]);
  
  // States for Update Modal (Lab Tech)
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  
  // States for View Modal (Doctor)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewResultData, setViewResultData] = useState(null);
  
  const { register, handleSubmit, reset } = useForm();
  const { user } = useAuth();

  // Permissions
  const canUpdateResult = ['LAB_TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'].includes(user?.role);
  const canViewResult = ['DOCTOR', 'ADMIN', 'SUPER_ADMIN', 'NURSE'].includes(user?.role);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/laboratory/requests');
      setRequests(res.data.data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch lab requests');
    }
  };

  useEffect(() => { fetchRequests(); }, []);

  const onSubmitUpdate = async (data) => {
    try {
      await api.put(`/laboratory/requests/${selectedRequest.id}`, {
        resultData: data.resultData,
        status: data.status
      });
      toast.success('Lab result updated successfully');
      setIsUpdateModalOpen(false);
      reset();
      fetchRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update result');
    }
  };

  const openUpdateModal = (request) => {
    setSelectedRequest(request);
    setIsUpdateModalOpen(true);
  };

  const openViewModal = (request) => {
    setViewResultData(request);
    setIsViewModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-semibold text-brand-primary mb-1">OPERATIONS</p>
          <h1 className="text-3xl font-bold text-brand-text">Laboratory</h1>
          <p className="text-brand-muted mt-1">Process test requests and results.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm">
        <div className="p-4 border-b border-brand-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input type="text" placeholder="Search requests..." className="pl-10 pr-4 py-2 border border-brand-border rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-brand-border text-sm text-brand-muted">
              <th className="p-4 font-medium">Test Name</th>
              <th className="p-4 font-medium">Patient</th>
              <th className="p-4 font-medium">Requested By</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id} className="border-b border-brand-border hover:bg-gray-50 text-sm">
                <td className="p-4 font-medium text-brand-text flex items-center gap-2">
                  <FlaskConical size={16} className="text-brand-teal"/> {req.test.name}
                </td>
                <td className="p-4">{req.patient.user.firstName} {req.patient.user.lastName}</td>
                <td className="p-4 text-brand-muted">Dr. {req.doctor.user.lastName}</td>
                <td className="p-4"><StatusBadge status={req.status} /></td>
                <td className="p-4">
                  
                  {/* LAB TECH BUTTON: Update Result */}
                  {canUpdateResult && req.status !== 'COMPLETED' && (
                    <button 
                      onClick={() => openUpdateModal(req)}
                      className="text-brand-primary font-medium hover:underline flex items-center gap-1"
                    >
                      <Edit size={14}/> Update Result
                    </button>
                  )}

                  {/* DOCTOR BUTTON: View Result */}
                  {canViewResult && req.status === 'COMPLETED' && (
                    <button 
                      onClick={() => openViewModal(req)}
                      className="text-brand-teal font-medium hover:underline flex items-center gap-1"
                    >
                      <Eye size={14}/> View Result
                    </button>
                  )}

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal: Update Result (Lab Tech) */}
      <Modal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} title="Update Lab Result">
        <form onSubmit={handleSubmit(onSubmitUpdate)} className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <p className="text-sm text-gray-500">Test Name</p>
            <p className="text-lg font-bold text-brand-text">{selectedRequest?.test?.name}</p>
            <p className="text-sm text-gray-500 mt-2">Patient: <span className="text-brand-text font-medium">{selectedRequest?.patient?.user?.firstName} {selectedRequest?.patient?.user?.lastName}</span></p>
          </div>
          
          <div>
            <label className="block text-sm mb-1">Test Results (Data)</label>
            <textarea 
              {...register('resultData', { required: 'Result data is required' })} 
              className="w-full p-2 border rounded" 
              rows="4"
              placeholder="e.g., WBC: 5.5, RBC: 4.8, Hemoglobin: 14.2"
              defaultValue={selectedRequest?.resultData || ''}
            ></textarea>
          </div>

          <div>
            <label className="block text-sm mb-1">Update Status</label>
            <select {...register('status', { required: true })} className="w-full p-2 border rounded bg-white" defaultValue={selectedRequest?.status}>
              <option value="PROCESSING">Processing</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button type="button" onClick={() => setIsUpdateModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Save Result</button>
          </div>
        </form>
      </Modal>

      {/* Modal: View Result (Doctor) */}
      <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Lab Test Results">
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-brand-primary font-medium">Test Name</p>
            <p className="text-xl font-bold text-brand-text">{viewResultData?.test?.name}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Patient</p>
              <p className="font-medium">{viewResultData?.patient?.user?.firstName} {viewResultData?.patient?.user?.lastName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <StatusBadge status={viewResultData?.status} />
            </div>
          </div>

          <div className="border-t pt-4 mt-4">
            <p className="text-sm text-gray-500 mb-2">Result Data</p>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 min-h-[100px] font-mono text-sm">
              {viewResultData?.resultData || "No data entered yet."}
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button type="button" onClick={() => setIsViewModalOpen(false)} className="px-4 py-2 bg-brand-primary text-white rounded hover:bg-blue-700">Close</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default LabList;