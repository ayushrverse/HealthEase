import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Activity, Shield, Award } from 'lucide-react';

const AnimatedLogo: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16"
    >
      {/* Simple Logo Container */}
      <div className="text-center relative">
        {/* Simple Heart Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg"
        >
          <Heart className="w-12 h-12 text-white" />
        </motion.div>

        {/* Simple Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
            HealthEase
          </h1>
          
          <p className="text-xl text-white/90 font-medium mb-8">
            Your Healthcare Companion
          </p>
        </motion.div>

        {/* Simple Feature Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 max-w-2xl mx-auto"
        >
          {[
            { icon: Heart, label: 'Trusted Care', color: 'text-red-300' },
            { icon: Shield, label: 'Secure Platform', color: 'text-green-300' },
            { icon: Activity, label: 'Expert Doctors', color: 'text-blue-300' },
            { icon: Award, label: 'Quality Service', color: 'text-yellow-300' }
          ].map((item, index) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center"
            >
              <item.icon className={`w-8 h-8 mb-2 ${item.color}`} />
              <span className="text-sm font-medium text-white">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AnimatedLogo;