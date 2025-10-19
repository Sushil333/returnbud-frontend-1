// hooks/useAuth.ts (or wherever useAuth is)
import { AuthContext } from '@/context/AuthContext'; // 👈 FIX THIS PATH
import { useContext } from 'react';
import { AuthContextValue } from '@/context/AuthContext'; // 👈 Optional: Import the type for better typing

// This assumes AuthContext lives in src/context/AuthContext.tsx
export default function useAuth(): AuthContextValue { // 👈 Add return type
  // Use AuthContext, not AppContext
  const context = useContext(AuthContext); 
  
  if (!context) {
    // Correct the error message for clarity
    throw new Error('useAuth must be used within an AuthProvider'); 
  }
  return context;
};