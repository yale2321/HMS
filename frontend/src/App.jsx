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

// Import the new pages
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
          
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<AdminDashboard />} />
              <Route path="/patients" element={<PatientList />} />
              <Route path="/doctors" element={<DoctorList />} />
              <Route path="/appointments" element={<AppointmentList />} />
              <Route path="/medical-records" element={<MedicalRecordList />} />
              <Route path="/ipd" element={<IPDList />} />
              <Route path="/pharmacy" element={<PharmacyDashboard />} />
              <Route path="/laboratory" element={<LabList />} />
              <Route path="/billing" element={<BillingDashboard />} />
              <Route path="/inventory" element={<InventoryList />} />
              
              {/* Remaining Placeholders */}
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