import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Message {
  id: string;
  sender: 'user' | 'doctor' | 'ai';
  content: string;
  timestamp: Date;
  doctorId?: string;
  patientId?: string;
  patientName?: string;
}

interface ChatContextType {
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;
  aiResponses: string[];
  getMessagesForDoctor: (doctorId: string) => Message[];
  getPatientChats: (doctorId: string) => { patientId: string; patientName: string; lastMessage: Message }[];
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  
  // Sample patient data for demo
  const samplePatients = [
    { id: '1', name: 'John Smith' },
    { id: '2', name: 'Emma Johnson' },
    { id: '3', name: 'Michael Brown' }
  ];

  const aiResponses = [
    "I understand your concern. Can you tell me more about your symptoms?",
    "Based on what you've described, I'd recommend consulting with a healthcare professional.",
    "That sounds like it could be related to several conditions. Have you experienced this before?",
    "I'd suggest monitoring your symptoms and keeping a record. When did this first start?",
    "For immediate concerns, please contact your healthcare provider or emergency services.",
    "It's important to maintain a healthy lifestyle. Are you currently taking any medications?",
    "I recommend scheduling an appointment with one of our specialists for a proper evaluation.",
    "Thank you for sharing that information. Have you noticed any patterns with your symptoms?"
  ];

  const addMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);

    // Auto-respond for AI chat
    if (message.sender === 'user' && !message.doctorId) {
      setTimeout(() => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }

    // Auto-respond for AI doctors
    if (message.sender === 'user' && message.doctorId && (message.doctorId === 'ai-1' || message.doctorId === 'ai-2')) {
      setTimeout(() => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'doctor',
          content: getAIDoctorResponse(message.content, message.doctorId!),
          timestamp: new Date(),
          doctorId: message.doctorId,
          patientId: message.patientId,
          patientName: message.patientName
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 2000);
    }
  };

  const getAIDoctorResponse = (userMessage: string, doctorId: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Emergency response for all AI doctors
    if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent') || lowerMessage.includes('911')) {
      return "⚠️ If this is a medical emergency, please call 911 immediately or use our Emergency Services section. I'm here to help with non-emergency medical guidance and consultations.";
    }
    
    const aiDoctorResponses = {
      'ai-1': [
        "Thank you for your message. Based on your symptoms, I'd like to gather more information to provide you with the best guidance.",
        "I understand your concern. Let me analyze your symptoms and provide you with evidence-based recommendations.",
        "Your health is important to me. Can you tell me more about when these symptoms started?",
        "I'm here to help you 24/7. Based on what you've described, here are some initial recommendations...",
        "Let me review your case thoroughly. Have you experienced any similar symptoms before?",
        "I recommend monitoring your symptoms closely. If they persist or worsen, please seek immediate medical attention."
      ],
      'ai-2': [
        "This is Dr. Health Bot from Emergency Medicine. I'm analyzing your symptoms for any urgent concerns.",
        "Based on your description, I need to assess the urgency of your situation. Are you experiencing any severe pain?",
        "Emergency assessment: Your symptoms require careful evaluation. Let me guide you through some questions.",
        "I'm here to help determine if you need immediate care. Can you rate your pain level from 1-10?",
        "For emergency situations, I can provide immediate guidance. Are you in a safe location right now?",
        "Let me help you understand your symptoms better. Have you taken any medications recently?"
      ]
    };

    const responses = aiDoctorResponses[doctorId as keyof typeof aiDoctorResponses] || aiDoctorResponses['ai-1'];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const clearMessages = () => {
    setMessages([]);
  };

  const getMessagesForDoctor = (doctorId: string) => {
    return messages.filter(m => m.doctorId === doctorId);
  };

  const getPatientChats = (doctorId: string) => {
    const doctorMessages = messages.filter(m => m.doctorId === doctorId);
    const patientChats: { [key: string]: { patientId: string; patientName: string; lastMessage: Message } } = {};
    
    doctorMessages.forEach(message => {
      if (message.patientId && message.patientName) {
        patientChats[message.patientId] = {
          patientId: message.patientId,
          patientName: message.patientName,
          lastMessage: message
        };
      }
    });
    
    return Object.values(patientChats);
  };

  return (
    <ChatContext.Provider value={{
      messages,
      addMessage,
      clearMessages,
      aiResponses,
      getMessagesForDoctor,
      getPatientChats
    }}>
      {children}
    </ChatContext.Provider>
  );
};