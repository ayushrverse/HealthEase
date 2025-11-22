import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send, User, Bot } from 'lucide-react';
import { useDoctorContext } from '../context/DoctorContext';
import { useChatContext } from '../context/ChatContext';
import { usePatientContext } from '../context/PatientContext';

const ChatRoom: React.FC = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const navigate = useNavigate();
  const { doctors } = useDoctorContext();
  const { messages, addMessage } = useChatContext();
  const { currentPatient } = usePatientContext();
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const doctor = doctors.find(d => d.id === doctorId);
  const chatMessages = messages.filter(m => 
    m.doctorId === doctorId && 
    (m.patientId === currentPatient?.id || !m.patientId || m.sender === 'doctor' || m.sender === 'ai')
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      addMessage({
        sender: 'user',
        content: newMessage,
        doctorId: doctorId,
        patientId: currentPatient?.id,
        patientName: currentPatient?.name
      });
      setNewMessage('');

      // Only simulate response for non-AI doctors
      if (!doctor?.isAI) {
        setTimeout(() => {
          const doctorResponses = [
            "Thank you for reaching out. I'll review your case and get back to you shortly.",
            "Based on your symptoms, I recommend some tests. Let me schedule them for you.",
            "I understand your concern. Can you provide more details about when this started?",
            "This is a common condition. I'll prescribe some medication and follow-up instructions.",
            "I'd like to schedule a video consultation to better assess your situation.",
            "Your test results look good. Let's discuss the next steps for your treatment."
          ];
          
          addMessage({
            sender: 'doctor',
            content: doctorResponses[Math.floor(Math.random() * doctorResponses.length)],
            doctorId: doctorId,
            patientId: currentPatient?.id,
            patientName: currentPatient?.name
          });
        }, 2000);
      }
    }
  };

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Doctor not found</h2>
          <button
            onClick={() => navigate('/doctor-dashboard')}
            className="text-blue-600 hover:underline"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto h-screen flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-lg p-4 flex items-center justify-between"
        >
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/doctor-dashboard')}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </motion.button>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={doctor.avatar}
                  alt={doctor.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                  doctor.isOnline ? 'bg-green-500' : 'bg-gray-400'
                }`} />
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">{doctor.name}</h2>
                <p className="text-sm text-gray-600">{doctor.specialty}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${doctor.isOnline ? 'bg-green-500' : 'bg-gray-400'}`} />
            <span className="text-sm text-gray-600">
              {doctor.isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
        </motion.div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Start a conversation with {doctor.name}
              </h3>
              <p className="text-gray-600">Send a message to begin your consultation</p>
            </motion.div>
          ) : (
            chatMessages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.sender === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-800 shadow-md'
                }`}>
                  <div className="flex items-center space-x-2 mb-1">
                    {message.sender === 'doctor' && (
                      <img
                        src={doctor.avatar}
                        alt={doctor.name}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                    )}
                    <span className="text-xs opacity-75">
                      {message.sender === 'user' ? 'You' : doctor.name}
                    </span>
                  </div>
                  <p>{message.content}</p>
                  <p className="text-xs opacity-75 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </motion.div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-t border-gray-200 p-4"
        >
          <form onSubmit={handleSendMessage} className="flex items-center space-x-4">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              type="submit"
              className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ChatRoom;