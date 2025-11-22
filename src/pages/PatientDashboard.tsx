import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, User, Star, DollarSign, Clock, Bot } from 'lucide-react';
import { useDoctorContext } from '../context/DoctorContext';
import { usePatientContext } from '../context/PatientContext';

const PatientDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { doctors } = useDoctorContext();
  const { currentPatient } = usePatientContext();

  const handleChatWithDoctor = (doctorId: string) => {
    navigate(`/chat/${doctorId}`);
  };

  const handleViewProfile = (doctorId: string) => {
    navigate(`/doctor-profile/${doctorId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/')}
              className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </motion.button>
            <h1 className="text-4xl font-bold text-gray-800">Find a Doctor</h1>
          </div>
          
          {currentPatient && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3 bg-white rounded-full px-6 py-3 shadow-lg"
            >
              <img
                src={currentPatient.avatar}
                alt={currentPatient.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-gray-800">{currentPatient.name}</p>
                <p className="text-sm text-gray-600">Patient</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Available Doctors */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <User className="w-6 h-6 mr-2" />
                Available Doctors
              </h2>
              
              <div className="space-y-6">
                {doctors.map((doctor, index) => (
                  <motion.div
                    key={doctor.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={doctor.avatar}
                            alt={doctor.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                          <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${
                            doctor.isOnline ? 'bg-green-500' : 'bg-gray-400'
                          }`} />
                          {doctor.isAI && (
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                              <Bot className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 text-lg flex items-center">
                            {doctor.name}
                            {doctor.isAI && (
                              <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                AI
                              </span>
                            )}
                          </h3>
                          <p className="text-blue-600 font-medium">{doctor.specialty}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {doctor.experience}
                            </div>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 mr-1 text-yellow-500" />
                              {doctor.rating}
                            </div>
                            <div className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1 text-green-500" />
                              {doctor.consultationFee === 0 ? 'Free' : `$${doctor.consultationFee}`}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleViewProfile(doctor.id)}
                          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                          View Profile
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleChatWithDoctor(doctor.id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Chat</span>
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Doctors</span>
                  <span className="font-semibold text-2xl text-blue-600">{doctors.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Online Now</span>
                  <span className="font-semibold text-2xl text-green-600">
                    {doctors.filter(d => d.isOnline).length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">AI Doctors</span>
                  <span className="font-semibold text-2xl text-purple-600">
                    {doctors.filter(d => d.isAI).length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Emergency Services</span>
                  <span className="font-semibold text-2xl text-red-600">24/7</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Average Rating</span>
                  <span className="font-semibold text-2xl text-yellow-600">
                    {(doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1)}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl shadow-2xl p-6 text-white"
            >
              <h3 className="text-lg font-semibold mb-4">Your Health Journey</h3>
              <p className="text-sm opacity-90 mb-4">
                Connect with qualified doctors and AI assistants for comprehensive healthcare.
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-sm">Ready to help you</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;