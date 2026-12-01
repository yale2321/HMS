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
import MedicalRecordList from './pages/medical-records/MedicalRecordList';
import IPDList from './pages/ipd/IPDList';
import LabList from './pages/laboratory/LabList';
import InventoryList from './pages/inventory/InventoryList';
import PlaceholderPage from './pages/PlaceholderPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          {/* Base Protected Route (Anyone logged in) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<AdminDashboard />} />
{/*               
              Clinical Routes
              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST']} />}>
                <Route path="/patients" element={<PatientList />} />
                <Route path="/appointments" element={<AppointmentList />} />
                <Route path="/ipd" element={<IPDList />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE']} />}>
                <Route path="/medical-records" element={<MedicalRecordList />} />
              </Route> */}





















                            {/* Clinical Routes (Allow Doctors, Nurses, and Receptionists) */}
              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST']} />}>
                <Route path="/patients" element={<PatientList />} />
                <Route path="/appointments" element={<AppointmentList />} />
                <Route path="/ipd" element={<IPDList />} />
                <Route path="/doctors" element={<DoctorList />} /> {/* <-- MOVED HERE */}
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'DOCTOR', 'NURSE']} />}>
                <Route path="/medical-records" element={<MedicalRecordList />} />
              </Route>

              {/* Operations Routes */}
              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'PHARMACIST']} />}>
                <Route path="/pharmacy" element={<PharmacyDashboard />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'ACCOUNTANT']} />}>
                <Route path="/billing" element={<BillingDashboard />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'LAB_TECHNICIAN', 'DOCTOR']} />}>
                <Route path="/laboratory" element={<LabList />} />
              </Route>

              {/* Strictly Admin Only */}
              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']} />}>
                <Route path="/inventory" element={<InventoryList />} />
                <Route path="/reports" element={<PlaceholderPage title="Reports & Analytics" />} />
                <Route path="/settings" element={<PlaceholderPage title="System Settings" />} />
              </Route>

              {/* Operations Routes */}
              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'PHARMACIST']} />}>
                <Route path="/pharmacy" element={<PharmacyDashboard />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'ACCOUNTANT']} />}>
                <Route path="/billing" element={<BillingDashboard />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'LAB_TECHNICIAN', 'DOCTOR']} />}>
                <Route path="/laboratory" element={<LabList />} />
              </Route>

              {/* Admin Only */}
              <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']} />}>
                <Route path="/doctors" element={<DoctorList />} />
                <Route path="/inventory" element={<InventoryList />} />
                <Route path="/reports" element={<PlaceholderPage title="Reports & Analytics" />} />
                <Route path="/settings" element={<PlaceholderPage title="System Settings" />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;