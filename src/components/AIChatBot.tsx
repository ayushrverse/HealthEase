import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Bot, User } from 'lucide-react';
import { useChatContext } from '../context/ChatContext';
import { usePatientContext } from '../context/PatientContext';

const AIChatBot: React.FC = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{
    id: string;
    sender: 'user' | 'ai';
    content: string;
    timestamp: Date;
  }>>([]);
  const { addMessage } = useChatContext();
  const { currentPatient } = usePatientContext();

  const quickQuestions = [
    "What should I do in an emergency?",
    "What are the symptoms of flu?",
    "How to maintain good health?",
    "When should I see a doctor?"
  ];

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
      return "If this is a medical emergency, please call 911 immediately or visit the Emergency Services section below. For urgent but non-life-threatening issues, I can help guide you or connect you with our doctors.";
    } else if (lowerMessage.includes('flu') || lowerMessage.includes('fever')) {
      return "Common flu symptoms include fever, cough, body aches, fatigue, and congestion. Rest, stay hydrated, and consult a doctor if symptoms worsen or persist beyond a week.";
    } else if (lowerMessage.includes('health') || lowerMessage.includes('healthy')) {
      return "To maintain good health: eat a balanced diet, exercise regularly, get adequate sleep (7-9 hours), stay hydrated, manage stress, and have regular check-ups with your healthcare provider.";
    } else if (lowerMessage.includes('doctor') || lowerMessage.includes('appointment')) {
      return "You should see a doctor if you have persistent symptoms, severe pain, high fever, difficulty breathing, or any concerning changes in your health. For non-urgent matters, you can also consult our available doctors through the platform.";
    } else if (lowerMessage.includes('diet') || lowerMessage.includes('food')) {
      return "A healthy diet includes plenty of fruits and vegetables, whole grains, lean proteins, and healthy fats. Limit processed foods, sugar, and excessive salt. Stay hydrated with water throughout the day.";
    } else if (lowerMessage.includes('pain') || lowerMessage.includes('hurt')) {
      return "For minor pain, rest and over-the-counter pain relievers may help. However, persistent, severe, or worsening pain should be evaluated by a healthcare professional. Don't ignore warning signs.";
    } else {
      return "I'm here to help with your health questions! You can ask me about symptoms, general health advice, or when to see a doctor. For specific medical concerns, I recommend consulting with one of our qualified doctors.";
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      const userMessage = {
        id: Date.now().toString(),
        sender: 'user' as const,
        content: message,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, userMessage]);

      // Add AI response after a short delay
      setTimeout(() => {
        const aiResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'ai' as const,
          content: getAIResponse(message),
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);

      setMessage('');
    }
  };

  const handleQuickQuestion = (question: string) => {
    setMessage(question);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <div className="bg-white rounded-3xl shadow-xl p-8">
        {/* Floating Animation Background */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20"
              style={{
                top: `${20 + Math.random() * 60}%`,
                left: `${10 + Math.random() * 80}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                scale: [0.5, 1, 0.5],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 relative"
          >
            <motion.div
              animate={{
                rotate: [0, 360]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <Bot className="w-10 h-10 text-white" />
            </motion.div>
            
            {/* Orbiting Dots */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full"
                style={{
                  top: '50%',
                  left: '50%',
                  transformOrigin: '0 0'
                }}
                animate={{
                  rotate: [0, 360],
                  x: [30, 30],
                  y: [-1, -1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.7,
                  ease: "linear"
                }}
              />
            ))}
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">AI Health Assistant</h2>
          <p className="text-gray-600">Get instant answers to your health questions</p>
        </div>

        {/* Quick Questions */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Quick Questions:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {quickQuestions.map((question, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleQuickQuestion(question)}
                className="text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg text-blue-700 text-sm transition-colors"
              >
                {question}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-80 overflow-y-auto border border-gray-200 rounded-lg p-4 mb-4 bg-gray-50">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">
              <Bot className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p>Hello! I'm your AI health assistant. Ask me anything about health and wellness!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${
                    msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      msg.sender === 'user' 
                        ? 'bg-blue-600' 
                        : 'bg-gradient-to-br from-purple-500 to-blue-600'
                    }`}>
                      {msg.sender === 'user' ? (
                        <User className="w-4 h-4 text-white" />
                      ) : (
                        <Bot className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className={`px-4 py-2 rounded-lg ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-800 shadow-md'
                    }`}>
                      <p className="text-sm">{msg.content}</p>
                      <p className={`text-xs mt-1 ${
                        msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="flex space-x-4">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask me anything about your health..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!message.trim()}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
            <span>Send</span>
          </motion.button>
        </form>
      </div>
    </motion.section>
  );
};

export default AIChatBot;