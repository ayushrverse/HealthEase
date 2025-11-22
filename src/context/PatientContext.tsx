import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Patient {
  id: string;
  name: string;
  email: string;
  avatar: string;
  age: number;
  phone: string;
  medicalHistory: string[];
  currentMedications: string[];
}

interface PatientContextType {
  patients: Patient[];
  currentPatient: Patient | null;
  setCurrentPatient: (patient: Patient | null) => void;
  addPatient: (patient: Omit<Patient, 'id'>) => void;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const usePatientContext = () => {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error('usePatientContext must be used within a PatientProvider');
  }
  return context;
};

export const PatientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPatient, setCurrentPatient] = useState<Patient | null>(null);
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@email.com',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      age: 35,
      phone: '+91 98765 43210',
      medicalHistory: ['Hypertension', 'Diabetes Type 2'],
      currentMedications: ['Metformin', 'Lisinopril']
    },
    {
      id: '2',
      name: 'Emma Johnson',
      email: 'emma.johnson@email.com',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      age: 28,
      phone: '+91 87654 32109',
      medicalHistory: ['Asthma'],
      currentMedications: ['Albuterol Inhaler']
    },
    {
      id: '3',
      name: 'Michael Brown',
      email: 'michael.brown@email.com',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1',
      age: 42,
      phone: '+91 76543 21098',
      medicalHistory: ['High Cholesterol', 'Anxiety'],
      currentMedications: ['Atorvastatin', 'Sertraline']
    }
  ]);

  const addPatient = (patientData: Omit<Patient, 'id'>) => {
    const newPatient: Patient = {
      ...patientData,
      id: Date.now().toString()
    };
    setPatients(prev => [...prev, newPatient]);
  };

  return (
    <PatientContext.Provider value={{
      patients,
      currentPatient,
      setCurrentPatient,
      addPatient
    }}>
      {children}
    </PatientContext.Provider>
  );
};