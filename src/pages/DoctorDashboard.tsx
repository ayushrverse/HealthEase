import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, User, Star, DollarSign, Clock, Power, Users, Bell } from 'lucide-react';
import { useDoctorContext } from '../context/DoctorContext';
import { useChatContext } from '../context/ChatContext';

const DoctorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { doctors, currentDoctor, toggleDoctorStatus } = useDoctorContext();
  const { getPatientChats } = useChatContext();

  const handleChatWithDoctor = (doctorId: string) => {
    navigate(`/chat/${doctorId}`);
  };

  const handleToggleStatus = (doctorId: string) => {
    toggleDoctorStatus(doctorId);
  };

  const patientChats = currentDoctor ? getPatientChats(currentDoctor.id) : [];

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
            <h1 className="text-4xl font-bold text-gray-800">Doctor Dashboard</h1>
          </div>
          
          {currentDoctor && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3 bg-white rounded-full px-6 py-3 shadow-lg"
            >
              <img
                src={currentDoctor.avatar}
                alt={currentDoctor.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-gray-800">{currentDoctor.name}</p>
                <p className="text-sm text-gray-600">{currentDoctor.specialty}</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Available Doctors */}
          <div className="lg:col-span-1">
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
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 text-lg">{doctor.name}</h3>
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
                              ${doctor.consultationFee}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleToggleStatus(doctor.id)}
                          className={`p-2 rounded-full ${
                            doctor.isOnline ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          <Power className="w-5 h-5" />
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

          {/* Patient Messages */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Users className="w-6 h-6 mr-2" />
                Patient Messages
              </h2>
              
              {patientChats.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No patient messages yet</p>
                  <p className="text-sm text-gray-500 mt-2">Patients will appear here when they start conversations</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {patientChats.map((chat, index) => (
                    <motion.div
                      key={chat.patientId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-50 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => navigate(`/chat/${currentDoctor?.id}`)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-800">{chat.patientName}</h3>
                        <span className="text-xs text-gray-500">
                          {chat.lastMessage.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {chat.lastMessage.content}
                      </p>
                      <div className="flex items-center mt-2">
                        <Bell className="w-4 h-4 text-blue-600 mr-1" />
                        <span className="text-xs text-blue-600">New message</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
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
              className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-2xl p-6 text-white"
            >
              <h3 className="text-lg font-semibold mb-4">HealthEase Platform</h3>
              <p className="text-sm opacity-90 mb-4">
                Connect with patients and provide quality healthcare services through our platform.
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-sm">System Online</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;