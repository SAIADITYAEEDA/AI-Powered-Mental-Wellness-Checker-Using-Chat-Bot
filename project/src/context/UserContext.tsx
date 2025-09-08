import React, { createContext, useContext, useState, useEffect } from 'react';

interface EmotionData {
  emotion: string;
  sentiment: string;
  confidence: number;
  timestamp: Date;
}

interface MentalHealthScore {
  score: number;
  category: string;
  timestamp: Date;
}

interface UserData {
  emotions: EmotionData[];
  mentalHealthScores: MentalHealthScore[];
  journalEntries: string[];
  recommendationFeedback: { [key: string]: number };
}

interface UserContextType {
  userData: UserData;
  addEmotion: (emotion: EmotionData) => void;
  addMentalHealthScore: (score: MentalHealthScore) => void;
  addJournalEntry: (entry: string) => void;
  addFeedback: (contentId: string, rating: number) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userData, setUserData] = useState<UserData>({
    emotions: [],
    mentalHealthScores: [],
    journalEntries: [],
    recommendationFeedback: {}
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('mentalWellnessData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      // Convert timestamp strings back to Date objects
      parsed.emotions = parsed.emotions?.map((e: any) => ({
        ...e,
        timestamp: new Date(e.timestamp)
      })) || [];
      parsed.mentalHealthScores = parsed.mentalHealthScores?.map((s: any) => ({
        ...s,
        timestamp: new Date(s.timestamp)
      })) || [];
      setUserData(parsed);
    }
  }, []);

  // Save data to localStorage whenever userData changes
  useEffect(() => {
    localStorage.setItem('mentalWellnessData', JSON.stringify(userData));
  }, [userData]);

  const addEmotion = (emotion: EmotionData) => {
    setUserData(prev => ({
      ...prev,
      emotions: [...prev.emotions, emotion]
    }));
  };

  const addMentalHealthScore = (score: MentalHealthScore) => {
    setUserData(prev => ({
      ...prev,
      mentalHealthScores: [...prev.mentalHealthScores, score]
    }));
  };

  const addJournalEntry = (entry: string) => {
    setUserData(prev => ({
      ...prev,
      journalEntries: [...prev.journalEntries, entry]
    }));
  };

  const addFeedback = (contentId: string, rating: number) => {
    setUserData(prev => ({
      ...prev,
      recommendationFeedback: {
        ...prev.recommendationFeedback,
        [contentId]: rating
      }
    }));
  };

  return (
    <UserContext.Provider value={{
      userData,
      addEmotion,
      addMentalHealthScore,
      addJournalEntry,
      addFeedback
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};