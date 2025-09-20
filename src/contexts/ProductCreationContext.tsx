"use client";

import React, { createContext, useState, ReactNode } from 'react';
import type { GenerateProductDescriptionOutput } from '@/ai/flows/generate-product-descriptions';
import type { EnhanceProductStoryOutput } from '@/ai/flows/enhance-product-stories';
import type { CreateMarketingKitOutput } from '@/ai/flows/create-marketing-kit';

interface ProductState {
  productImage: string | null;
  productName: string;
  description: GenerateProductDescriptionOutput | null;
  story: EnhanceProductStoryOutput | null;
  marketingKit: CreateMarketingKitOutput | null;
}

interface ProductCreationContextType {
  productState: ProductState;
  setProductImage: (image: string | null) => void;
  setProductName: (name: string) => void;
  setDescription: (desc: GenerateProductDescriptionOutput | null) => void;
  setStory: (story: EnhanceProductStoryOutput | null) => void;
  setMarketingKit: (kit: CreateMarketingKitOutput | null) => void;
  reset: () => void;
}

const initialState: ProductState = {
  productImage: null,
  productName: '',
  description: null,
  story: null,
  marketingKit: null,
};

export const ProductCreationContext = createContext<ProductCreationContextType | undefined>(undefined);

export const ProductCreationProvider = ({ children }: { children: ReactNode }) => {
  const [productState, setProductState] = useState<ProductState>(initialState);

  const setProductImage = (productImage: string | null) => setProductState(prev => ({ ...prev, productImage }));
  const setProductName = (productName: string) => setProductState(prev => ({ ...prev, productName }));
  const setDescription = (description: GenerateProductDescriptionOutput | null) => setProductState(prev => ({ ...prev, description }));
  const setStory = (story: EnhanceProductStoryOutput | null) => setProductState(prev => ({ ...prev, story }));
  const setMarketingKit = (marketingKit: CreateMarketingKitOutput | null) => setProductState(prev => ({ ...prev, marketingKit }));
  
  const reset = () => setProductState(initialState);

  return (
    <ProductCreationContext.Provider value={{ 
      productState, 
      setProductImage, 
      setProductName,
      setDescription, 
      setStory,
      setMarketingKit,
      reset 
    }}>
      {children}
    </ProductCreationContext.Provider>
  );
};
