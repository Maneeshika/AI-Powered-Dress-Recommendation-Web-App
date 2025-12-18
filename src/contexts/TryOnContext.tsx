import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ClothingItem } from '@/data/clothingInventory';

interface TryOnContextType {
  tryOnList: ClothingItem[];
  addToTryOn: (item: ClothingItem) => void;
  removeFromTryOn: (itemId: string) => void;
  clearTryOn: () => void;
  isInTryOn: (itemId: string) => boolean;
}

const TryOnContext = createContext<TryOnContextType | undefined>(undefined);

export function TryOnProvider({ children }: { children: ReactNode }) {
  const [tryOnList, setTryOnList] = useState<ClothingItem[]>([]);

  const addToTryOn = (item: ClothingItem) => {
    setTryOnList((prev) => {
      if (prev.find((i) => i.id === item.id)) {
        return prev;
      }
      return [...prev, item];
    });
  };

  const removeFromTryOn = (itemId: string) => {
    setTryOnList((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearTryOn = () => {
    setTryOnList([]);
  };

  const isInTryOn = (itemId: string) => {
    return tryOnList.some((item) => item.id === itemId);
  };

  return (
    <TryOnContext.Provider
      value={{
        tryOnList,
        addToTryOn,
        removeFromTryOn,
        clearTryOn,
        isInTryOn,
      }}
    >
      {children}
    </TryOnContext.Provider>
  );
}

export function useTryOn() {
  const context = useContext(TryOnContext);
  if (context === undefined) {
    throw new Error('useTryOn must be used within a TryOnProvider');
  }
  return context;
}
