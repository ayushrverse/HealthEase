import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import DoctorLogin from './pages/DoctorLogin';
import DoctorRegistration from './pages/DoctorRegistration';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientLogin from './pages/PatientLogin';
import PatientDashboard from './pages/PatientDashboard';
import ChatRoom from './pages/ChatRoom';
import DoctorProfile from './pages/DoctorProfile';
import { DoctorProvider } from './context/DoctorContext';
import { ChatProvider } from './context/ChatContext';
import { PatientProvider } from './context/PatientContext';
import Appointments from './pages/Appointments';
import MedicalRecords from './pages/MedicalRecords';
import Prescriptions from './pages/Prescriptions';

function App() {
  return (
    <DoctorProvider>
      <PatientProvider>
        <ChatProvider>
          <Router>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/doctor-login" element={<DoctorLogin />} />
                  <Route path="/doctor-registration" element={<DoctorRegistration />} />
                  <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
                  <Route path="/doctor-profile/:doctorId" element={<DoctorProfile />} />
                  <Route path="/patient-login" element={<PatientLogin />} />
                  <Route path="/patient-dashboard" element={<PatientDashboard />} />
                  <Route path="/chat/:doctorId" element={<ChatRoom />} />
                  <Route path="/appointments" element={<Appointments />} />
                  <Route path="/medical-records" element={<MedicalRecords />} />
                  <Route path="/prescriptions" element={<Prescriptions />} />
                </Routes>
              </AnimatePresence>
            </div>
          </Router>
        </ChatProvider>
      </PatientProvider>
    </DoctorProvider>
  );
}

export default App;