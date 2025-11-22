import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Star, Clock, DollarSign, MessageCircle, Phone, Mail, Globe, Award, Bot } from 'lucide-react';
import { useDoctorContext } from '../context/DoctorContext';

const DoctorProfile: React.FC = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const navigate = useNavigate();
  const { doctors } = useDoctorContext();

  const doctor = doctors.find(d => d.id === doctorId);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Doctor not found</h2>
          <button
            onClick={() => navigate('/patient-dashboard')}
            className="text-blue-600 hover:underline"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleStartChat = () => {
    navigate(`/chat/${doctor.id}`);
  };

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
            onClick={() => navigate('/patient-dashboard')}
            className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow mr-4"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </motion.button>
          <h1 className="text-4xl font-bold text-gray-800">Doctor Profile</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <img
                      src={doctor.avatar}
                      alt={doctor.name}
                      className="w-32 h-32 rounded-full object-cover border-4 border-white"
                    />
                    <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full border-4 border-white ${
                      doctor.isOnline ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                    {doctor.isAI && (
                      <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center border-4 border-white">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-2 flex items-center">
                      {doctor.name}
                      {doctor.isAI && (
                        <span className="ml-3 bg-white bg-opacity-20 text-white text-sm px-3 py-1 rounded-full">
                          AI Doctor
                        </span>
                      )}
                    </h2>
                    <p className="text-xl opacity-90 mb-4">{doctor.specialty}</p>
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center">
                        <Star className="w-5 h-5 mr-2 text-yellow-300" />
                        <span className="font-semibold">{doctor.rating}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 mr-2" />
                        <span>{doctor.experience}</span>
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="w-5 h-5 mr-2 text-green-300" />
                        <span>{doctor.consultationFee === 0 ? 'Free' : `$${doctor.consultationFee}`}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                      <Award className="w-6 h-6 mr-2 text-blue-600" />
                      About
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{doctor.bio}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Education</h3>
                    <p className="text-gray-600">{doctor.education}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                      <Globe className="w-6 h-6 mr-2 text-green-600" />
                      Languages
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {doctor.languages.map((language, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                        >
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>

                  {doctor.isAI && (
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h3 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
                        <Bot className="w-6 h-6 mr-2" />
                        AI Assistant Features
                      </h3>
                      <ul className="space-y-2 text-blue-700">
                        <li>• 24/7 availability for instant consultations</li>
                        <li>• Multilingual support for global patients</li>
                        <li>• Evidence-based medical recommendations</li>
                        <li>• Symptom analysis and triage</li>
                        <li>• Health monitoring and follow-ups</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className={`flex items-center justify-between p-3 rounded-lg ${
                  doctor.isOnline ? 'bg-green-50' : 'bg-gray-50'
                }`}>
                  <span className="text-gray-600">Status</span>
                  <span className={`font-semibold ${
                    doctor.isOnline ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {doctor.isOnline ? 'Online' : 'Offline'}
                  </span>
                </div>
                
                {!doctor.isAI && (
                  <>
                    <div className="flex items-center space-x-3 text-gray-600">
                      <Phone className="w-5 h-5" />
                      <span>+91 {Math.floor(Math.random() * 9000000000) + 1000000000}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-600">
                      <Mail className="w-5 h-5" />
                      <span>{doctor.name.toLowerCase().replace(/\s+/g, '.')}@healthease.com</span>
                    </div>
                  </>
                )}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStartChat}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Start Consultation</span>
              </motion.button>

              {!doctor.isAI && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center justify-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>Schedule Call</span>
                </motion.button>
              )}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl shadow-2xl p-6 text-white"
            >
              <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="opacity-90">Consultations</span>
                  <span className="font-bold text-xl">{doctor.isAI ? '∞' : '500+'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-90">Success Rate</span>
                  <span className="font-bold text-xl">{doctor.isAI ? '95%' : '98%'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-90">Response Time</span>
                  <span className="font-bold text-xl">{doctor.isAI ? 'Instant' : '< 5min'}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;