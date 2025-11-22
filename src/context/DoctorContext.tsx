import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  isOnline: boolean;
  experience: string;
  rating: number;
  consultationFee: number;
  education: string;
  bio: string;
  languages: string[];
  isAI?: boolean;
}

interface DoctorContextType {
  doctors: Doctor[];
  currentDoctor: Doctor | null;
  setCurrentDoctor: (doctor: Doctor | null) => void;
  toggleDoctorStatus: (doctorId: string) => void;
  addDoctor: (doctor: Omit<Doctor, 'id'>) => void;
}

const DoctorContext = createContext<DoctorContextType | undefined>(undefined);

export const useDoctorContext = () => {
  const context = useContext(DoctorContext);
  if (!context) {
    throw new Error('useDoctorContext must be used within a DoctorProvider');
  }
  return context;
};

export const DoctorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentDoctor, setCurrentDoctor] = useState<Doctor | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      isOnline: true,
      experience: '15 years',
      rating: 4.9,
      consultationFee: 150,
      education: 'MD from Harvard Medical School',
      bio: 'Specialized in cardiovascular diseases with extensive experience in interventional cardiology.',
      languages: ['English', 'Spanish']
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      specialty: 'Neurologist',
      avatar: 'https://images.pexels.com/photos/6203804/pexels-photo-6203804.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      isOnline: false,
      experience: '12 years',
      rating: 4.8,
      consultationFee: 180,
      education: 'MD from Johns Hopkins University',
      bio: 'Expert in neurological disorders and brain surgery with focus on epilepsy treatment.',
      languages: ['English', 'Mandarin']
    },
    {
      id: '3',
      name: 'Dr. Emily Rodriguez',
      specialty: 'Dermatologist',
      avatar: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      isOnline: true,
      experience: '10 years',
      rating: 4.7,
      consultationFee: 120,
      education: 'MD from Stanford University',
      bio: 'Specializing in cosmetic and medical dermatology with advanced laser treatments.',
      languages: ['English', 'Spanish', 'French']
    },
    {
      id: '4',
      name: 'Dr. James Wilson',
      specialty: 'Orthopedic Surgeon',
      avatar: 'https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      isOnline: true,
      experience: '20 years',
      rating: 4.9,
      consultationFee: 200,
      education: 'MD from Mayo Clinic College of Medicine',
      bio: 'Leading orthopedic surgeon specializing in joint replacement and sports medicine.',
      languages: ['English']
    },
    {
      id: 'ai-1',
      name: 'Dr. AI Assistant',
      specialty: 'General Medicine',
      avatar: 'https://images.pexels.com/photos/8376277/pexels-photo-8376277.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      isOnline: true,
      experience: 'AI Powered',
      rating: 4.8,
      consultationFee: 0,
      education: 'AI Medical Knowledge Base',
      bio: 'AI-powered medical assistant providing 24/7 health guidance and preliminary consultations.',
      languages: ['English', 'Spanish', 'French', 'German'],
      isAI: true
    },
    {
      id: 'ai-2',
      name: 'Dr. Health Bot',
      specialty: 'Emergency Medicine',
      avatar: 'https://images.pexels.com/photos/8376277/pexels-photo-8376277.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      isOnline: true,
      experience: 'AI Powered',
      rating: 4.7,
      consultationFee: 0,
      education: 'Advanced AI Medical Training',
      bio: 'Emergency medicine AI specialist for urgent health consultations and triage.',
      languages: ['English', 'Spanish', 'Mandarin'],
      isAI: true
    }
  ]);

  const addDoctor = (doctorData: Omit<Doctor, 'id'>) => {
    const newDoctor: Doctor = {
      ...doctorData,
      id: Date.now().toString()
    };
    setDoctors(prev => [...prev, newDoctor]);
  };

  const toggleDoctorStatus = (doctorId: string) => {
    setDoctors(prev => 
      prev.map(doctor => 
        doctor.id === doctorId 
          ? { ...doctor, isOnline: !doctor.isOnline }
          : doctor
      )
    );
  };

  return (
    <DoctorContext.Provider value={{
      doctors,
      currentDoctor,
      setCurrentDoctor,
      toggleDoctorStatus,
      addDoctor
    }}>
      {children}
    </DoctorContext.Provider>
  );
};