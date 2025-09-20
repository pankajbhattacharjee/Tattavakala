"use client";

import { useContext } from 'react';
import { ProductCreationContext } from '@/contexts/ProductCreationContext';

export const useProductCreation = () => {
  const context = useContext(ProductCreationContext);
  if (context === undefined) {
    throw new Error('useProductCreation must be used within a ProductCreationProvider');
  }
  return context;
};
