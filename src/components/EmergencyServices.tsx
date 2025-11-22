import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Truck, Shield, MapPin, Clock, AlertTriangle, Heart, Zap } from 'lucide-react';

const EmergencyServices: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const emergencyServices = [
    {
      id: 'ambulance',
      title: 'Ambulance',
      icon: Truck,
      number: '108',
      description: 'Medical emergency response',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
      urgency: 'Critical'
    },
    {
      id: 'police',
      title: 'Police',
      icon: Shield,
      number: '100',
      description: 'Law enforcement emergency',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      urgency: 'High'
    },
    {
      id: 'fire',
      title: 'Fire Department',
      icon: Zap,
      number: '101',
      description: 'Fire and rescue services',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      urgency: 'Critical'
    },
    {
      id: 'poison',
      title: 'Poison Control',
      icon: AlertTriangle,
      number: '1066',
      description: 'Poison emergency hotline',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      urgency: 'High'
    },
    {
      id: 'mental',
      title: 'Mental Health Crisis',
      icon: Heart,
      number: '9152987821',
      description: 'Suicide & crisis lifeline',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      urgency: 'Critical'
    },
    {
      id: 'hospital',
      title: 'Nearest Hospital',
      icon: MapPin,
      number: '102',
      description: 'City General Hospital',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
      textColor: 'text-teal-600',
      urgency: 'Medium'
    }
  ];

  const handleCall = (service: any) => {
    setSelectedService(service.id);
    // In a real app, this would initiate a call
    setTimeout(() => {
      setSelectedService(null);
    }, 3000);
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
          Emergency Services
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-600 max-w-3xl mx-auto"
        >
          Quick access to emergency services when you need immediate help. Available 24/7 for critical situations.
        </motion.p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {emergencyServices.map((service, index) => (
          <motion.div
            key={service.id}
            variants={item}
            whileHover={{ 
              scale: 1.05,
              rotateX: 5,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95 }}
            className={`${service.bgColor} rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 cursor-pointer group relative overflow-hidden`}
            onClick={() => handleCall(service)}
          >
            {/* Pulsing Background Effect */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-20"
              style={{
                background: `radial-gradient(circle, ${service.color.split(' ')[1]}, transparent)`
              }}
              animate={{
                scale: [0.8, 1.2, 0.8],
                opacity: [0, 0.3, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Urgency Badge */}
            <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
              service.urgency === 'Critical' ? 'bg-red-100 text-red-800' :
              service.urgency === 'High' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {service.urgency}
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
            >
              <motion.div
                animate={{
                  y: [0, -5, 0]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>
            </motion.div>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
            
            <div className="flex items-center justify-between">
              <div className={`flex items-center space-x-2 ${service.textColor} font-bold text-lg`}>
                <Phone className="w-5 h-5" />
                <span>{service.number}</span>
              </div>
              
              {selectedService === service.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center space-x-2 text-green-600"
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Calling...</span>
                </motion.div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="mt-6 flex items-center text-sm font-medium text-gray-500 group-hover:text-gray-700 transition-colors"
            >
              <Clock className="w-4 h-4 mr-2" />
              <span>Available 24/7</span>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Emergency Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-12 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-white text-center"
      >
        <div className="flex items-center justify-center space-x-4 mb-4">
          <AlertTriangle className="w-8 h-8" />
          <Heart className="w-8 h-8" />
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold mb-4">Emergency Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div>
            <h4 className="font-semibold mb-2">🚨 When to Call 911</h4>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Life-threatening emergencies</li>
              <li>• Severe injuries or accidents</li>
              <li>• Chest pain or difficulty breathing</li>
              <li>• Unconsciousness or seizures</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">📍 Stay Calm & Provide</h4>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Your exact location</li>
              <li>• Nature of the emergency</li>
              <li>• Number of people involved</li>
              <li>• Your contact information</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">⚡ First Aid Basics</h4>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Check for responsiveness</li>
              <li>• Call for help immediately</li>
              <li>• Apply pressure to bleeding</li>
              <li>• Don't move injured person</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default EmergencyServices;