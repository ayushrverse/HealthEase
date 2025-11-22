import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Pill, RefreshCw, AlertCircle } from 'lucide-react';

const Prescriptions: React.FC = () => {
  const navigate = useNavigate();

  const prescriptions = [
    {
      id: '1',
      medication: 'Metformin 500mg',
      dosage: 'Twice daily with meals',
      prescribedBy: 'Dr. Sarah Johnson',
      dateIssued: '2024-01-10',
      refillsLeft: 2,
      status: 'Active'
    },
    {
      id: '2',
      medication: 'Lisinopril 10mg',
      dosage: 'Once daily in the morning',
      prescribedBy: 'Dr. Sarah Johnson',
      dateIssued: '2024-01-10',
      refillsLeft: 0,
      status: 'Refill Needed'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/')}
            className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow mr-4"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </motion.button>
          <h1 className="text-4xl font-bold text-gray-800">My Prescriptions</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-2xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Current Medications</h2>
          
          <div className="space-y-4">
            {prescriptions.map((prescription, index) => (
              <motion.div
                key={prescription.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Pill className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{prescription.medication}</h3>
                      <p className="text-gray-600">{prescription.dosage}</p>
                      <p className="text-blue-600 text-sm">Prescribed by {prescription.prescribedBy}</p>
                      <p className="text-gray-500 text-sm">Issued: {prescription.dateIssued}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      prescription.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {prescription.status}
                    </span>
                    <p className="text-sm text-gray-600 mt-2">
                      Refills left: {prescription.refillsLeft}
                    </p>
                    {prescription.refillsLeft === 0 && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-2 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition-colors flex items-center space-x-1"
                      >
                        <RefreshCw className="w-4 h-4" />
                        <span>Request Refill</span>
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <h3 className="font-semibold text-yellow-800">Important Reminder</h3>
            </div>
            <p className="text-yellow-700 mt-2">
              Always take medications as prescribed. Contact your doctor if you experience any side effects.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Prescriptions;