import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SkinToneResult } from '@/utils/skinToneAnalysis';

interface AnalysisContextType {
  analysisResult: SkinToneResult | null;
  setAnalysisResult: (result: SkinToneResult | null) => void;
  capturedImage: string | null;
  setCapturedImage: (image: string | null) => void;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [analysisResult, setAnalysisResult] = useState<SkinToneResult | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  return (
    <AnalysisContext.Provider
      value={{
        analysisResult,
        setAnalysisResult,
        capturedImage,
        setCapturedImage,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  const context = useContext(AnalysisContext);
  if (context === undefined) {
    throw new Error('useAnalysis must be used within an AnalysisProvider');
  }
  return context;
}
