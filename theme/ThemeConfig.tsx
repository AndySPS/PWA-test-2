
import React, { createContext, useContext, ReactNode } from 'react';
import { M3_TOKENS } from './tokens';

interface ThemeContextType {
  theme: typeof M3_TOKENS;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <ThemeContext.Provider value={{ theme: M3_TOKENS }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useM3Theme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useM3Theme must be used within a ThemeProvider');
  }
  return context.theme;
};
