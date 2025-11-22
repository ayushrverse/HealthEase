import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, Shield, Users, Award } from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';

const Header: React.FC = () => {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-blue-600 to-purple-700 text-white"
    >
      <div className="container mx-auto px-4 py-16">
        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          className="flex justify-between items-center mb-12"
        >
          <div className="flex items-center space-x-2">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Heart className="w-8 h-8 text-red-300" />
            </motion.div>
            <motion.span 
              className="text-2xl font-bold"
              whileHover={{ 
                scale: 1.05,
                color: "#ffffff"
              }}
            >
              HealthEase
            </motion.span>
          </div>
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/patient-login')}
              className="bg-white bg-opacity-20 text-white px-6 py-2 rounded-full hover:bg-opacity-30 transition-all"
            >
              Patient Login
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/doctor-login')}
              className="bg-white text-blue-600 px-6 py-2 rounded-full hover:bg-gray-100 transition-all font-semibold"
            >
              Doctor Login
            </motion.button>
          </div>
        </motion.div>

        <div className="text-center relative">
          {/* Animated Logo */}
          <AnimatedLogo />
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="text-xl mb-8 max-w-3xl mx-auto mt-8"
          >
            Connecting patients with expert doctors through AI-powered assistance, emergency services, and seamless consultations. Your health, our priority.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-2xl mx-auto"
          >
            {[
              { icon: Heart, label: 'Trusted Care', color: 'text-red-300' },
              { icon: Shield, label: 'Secure Platform', color: 'text-green-300' },
              { icon: Users, label: 'Expert Doctors', color: 'text-blue-300' },
              { icon: Award, label: 'Quality Service', color: 'text-yellow-300' }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.0 + index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <item.icon className={`w-8 h-8 mb-2 ${item.color}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;