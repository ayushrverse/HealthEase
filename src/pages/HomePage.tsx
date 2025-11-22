import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import AIChatBot from '../components/AIChatBot';
import PatientPortals from '../components/PatientPortals';
import EmergencyServices from '../components/EmergencyServices';
import ConsultDoctor from '../components/ConsultDoctor';
import MedicineInfo from '../components/MedicineInfo';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-12">
        <AIChatBot />
        <PatientPortals />
        <MedicineInfo />
        <EmergencyServices />
        <ConsultDoctor />
      </main>
      <Footer />
    </motion.div>
  );
};

export default HomePage;