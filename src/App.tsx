import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import ThemedComponent from "./ThemedComponent";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div style={{ textAlign: "center", padding: "30px" }}>
        <h1 style={{ color: "#5a2a44" }}>Tema de Maquiagem</h1>
        <ThemedComponent text="Batom Matte" />
        <ThemedComponent text="Paleta de Sombras" />
        <ThemedComponent text="Blush Iluminador" />
      </div>
    </ThemeProvider>
  );
};

export default App;
