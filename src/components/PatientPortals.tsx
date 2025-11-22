import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, FileText, Pill, Activity, Clock, User, Heart, Shield } from 'lucide-react';

const PatientPortals: React.FC = () => {
  const navigate = useNavigate();

  const portals = [
    {
      icon: Calendar,
      title: 'Appointments',
      description: 'Schedule and manage your medical appointments',
      color: 'from-blue-500 to-blue-600',
      iconColor: 'text-blue-600',
      route: '/appointments'
    },
    {
      icon: FileText,
      title: 'Medical Records',
      description: 'Access your complete medical history and reports',
      color: 'from-green-500 to-green-600',
      iconColor: 'text-green-600',
      route: '/medical-records'
    },
    {
      icon: Pill,
      title: 'Prescriptions',
      description: 'Manage your medications and refill requests',
      color: 'from-purple-500 to-purple-600',
      iconColor: 'text-purple-600',
      route: '/prescriptions'
    },
    {
      icon: Activity,
      title: 'Health Monitoring',
      description: 'Track your vital signs and health metrics',
      color: 'from-red-500 to-red-600',
      iconColor: 'text-red-600',
      route: '/health-monitoring'
    },
    {
      icon: Clock,
      title: 'Emergency Care',
      description: '24/7 emergency medical consultation',
      color: 'from-orange-500 to-orange-600',
      iconColor: 'text-orange-600',
      route: '/emergency-care'
    },
    {
      icon: User,
      title: 'Patient Profile',
      description: 'Update your personal and medical information',
      color: 'from-indigo-500 to-indigo-600',
      iconColor: 'text-indigo-600',
      route: '/patient-profile'
    }
  ];

  const handlePortalClick = (route: string) => {
    // For demo purposes, navigate to patient login if not logged in
    // In a real app, you'd check authentication status
    navigate('/patient-login');
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-800 mb-4"
        >
          Patient Portals
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-600 max-w-3xl mx-auto"
        >
          Comprehensive healthcare management at your fingertips. Access all your medical needs in one secure platform.
        </motion.p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {portals.map((portal, index) => (
          <motion.div
            key={portal.title}
            variants={item}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 cursor-pointer group relative overflow-hidden"
            onClick={() => handlePortalClick(portal.route)}
          >
            {/* Animated Background Gradient */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-10"
              style={{
                background: `linear-gradient(135deg, ${portal.color.split(' ')[1]}, ${portal.color.split(' ')[3]})`
              }}
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className={`w-16 h-16 bg-gradient-to-r ${portal.color} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10`}
            >
              <motion.div
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <portal.icon className="w-8 h-8 text-white" />
              </motion.div>
            </motion.div>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{portal.title}</h3>
            <p className="text-gray-600 leading-relaxed">{portal.description}</p>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="mt-6 flex items-center text-sm font-medium text-gray-500 group-hover:text-blue-600 transition-colors"
            >
              <span>Access Portal</span>
              <motion.div
                className="ml-2 w-2 h-2 bg-current rounded-full"
                animate={{ x: [0, 4, 0] }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Security Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center"
      >
        <div className="flex items-center justify-center space-x-4 mb-4">
          <Shield className="w-8 h-8" />
          <Heart className="w-8 h-8" />
          <Shield className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Your Privacy & Security</h3>
        <p className="text-lg opacity-90">
          All your medical data is encrypted and protected with industry-leading security measures.
        </p>
      </motion.div>
    </motion.section>
  );
};

export default PatientPortals;