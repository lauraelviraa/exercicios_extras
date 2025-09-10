import { createContext, type ReactNode } from "react";


interface Theme {
  backgroundColor: string;
  textColor: string;
  cardBackground: string;
  cardText: string;
  borderRadius: string;
  shadow: string;
  accent: string;
}

const makeupTheme: Theme = {
  backgroundColor: "#fff0f6",   
  textColor: "#5a2a44",        
  cardBackground: "#ffe6eb",  
  cardText: "#4a2c2a",         
  borderRadius: "16px",       
  shadow: "0 6px 14px rgba(90,42,68,0.2)", 
  accent: "#ff80ab"           
};

export const ThemeContext = createContext<Theme>(makeupTheme);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const theme: Theme = makeupTheme;

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};
