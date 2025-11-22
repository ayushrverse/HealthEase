import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Download, Eye, Calendar } from 'lucide-react';

const MedicalRecords: React.FC = () => {
  const navigate = useNavigate();

  const records = [
    {
      id: '1',
      title: 'Blood Test Results',
      date: '2024-01-10',
      doctor: 'Dr. Sarah Johnson',
      type: 'Lab Report',
      status: 'Normal'
    },
    {
      id: '2',
      title: 'Chest X-Ray',
      date: '2024-01-08',
      doctor: 'Dr. Michael Chen',
      type: 'Imaging',
      status: 'Clear'
    },
    {
      id: '3',
      title: 'Annual Physical Exam',
      date: '2024-01-05',
      doctor: 'Dr. Emily Rodriguez',
      type: 'Examination',
      status: 'Complete'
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
          <h1 className="text-4xl font-bold text-gray-800">Medical Records</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-2xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Health Records</h2>
          
          <div className="space-y-4">
            {records.map((record, index) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <FileText className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{record.title}</h3>
                      <p className="text-blue-600">{record.doctor}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {record.date}
                        </div>
                        <span>{record.type}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      {record.status}
                    </span>
                    <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                      <Eye className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MedicalRecords;