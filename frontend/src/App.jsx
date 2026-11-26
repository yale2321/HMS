// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './routes/ProtectedRoute';

// import MainLayout from './layouts/MainLayout';
// import LoginPage from './pages/auth/LoginPage';
// import AdminDashboard from './pages/admin/AdminDashboard';
// import PatientList from './pages/patients/PatientList';
// import AppointmentList from './pages/appointments/AppointmentList';
// import PharmacyDashboard from './pages/pharmacy/PharmacyDashboard';
// import BillingDashboard from './pages/billing/BillingDashboard';

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Toaster position="top-right" />
//         <Routes>
//           <Route path="/login" element={<LoginPage />} />
          
//           <Route element={<ProtectedRoute />}>
//             <Route element={<MainLayout />}>
//               <Route path="/" element={<Navigate to="/dashboard" replace />} />
//               <Route path="/dashboard" element={<AdminDashboard />} />
//               <Route path="/patients" element={<PatientList />} />
//               <Route path="/appointments" element={<AppointmentList />} />
//               <Route path="/pharmacy" element={<PharmacyDashboard />} />
//               <Route path="/billing" element={<BillingDashboard />} />
//             </Route>
//           </Route>
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

import MainLayout from './layouts/MainLayout';
import LoginPage from './pages/auth/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import PatientList from './pages/patients/PatientList';
import AppointmentList from './pages/appointments/AppointmentList';
import PharmacyDashboard from './pages/pharmacy/PharmacyDashboard';
import BillingDashboard from './pages/billing/BillingDashboard';
import DoctorList from './pages/doctors/DoctorList';
import PlaceholderPage from './pages/PlaceholderPage';

function App() {
  return (
    <AuthProvider>
      {/* Added future flags to fix the terminal warnings */}
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<AdminDashboard />} />
              <Route path="/patients" element={<PatientList />} />
              <Route path="/appointments" element={<AppointmentList />} />
              <Route path="/pharmacy" element={<PharmacyDashboard />} />
              <Route path="/billing" element={<BillingDashboard />} />
              <Route path="/doctors" element={<DoctorList />} />
              
              {/* Placeholder Routes for Sidebar Links */}
              <Route path="/medical-records" element={<PlaceholderPage title="Medical Records" />} />
              <Route path="/ipd" element={<PlaceholderPage title="OPD & IPD" />} />
              <Route path="/laboratory" element={<PlaceholderPage title="Laboratory" />} />
              <Route path="/inventory" element={<PlaceholderPage title="Inventory" />} />
              <Route path="/reports" element={<PlaceholderPage title="Reports & Analytics" />} />
              <Route path="/notifications" element={<PlaceholderPage title="Notifications" />} />
              <Route path="/settings" element={<PlaceholderPage title="System Settings" />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;