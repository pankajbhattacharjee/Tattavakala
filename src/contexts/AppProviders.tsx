"use client";

import React from 'react';
import { AuthProvider } from './AuthContext';
import { ProductCreationProvider } from './ProductCreationContext';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ProductCreationProvider>{children}</ProductCreationProvider>
    </AuthProvider>
  );
}
