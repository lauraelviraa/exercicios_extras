import React, { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

interface ThemedComponentProps {
  text: string;
}

const ThemedComponent: React.FC<ThemedComponentProps> = ({ text }) => {
  const { cardBackground, cardText, borderRadius, shadow, accent } = useContext(ThemeContext);

  return (
    <div
      style={{
        backgroundColor: cardBackground,
        color: cardText,
        padding: "20px",
        margin: "15px auto",
        width: "80%",
        maxWidth: "500px",
        borderRadius: borderRadius,
        boxShadow: shadow,
        fontWeight: 500,
        fontSize: "18px",
        textAlign: "center",
        border: `2px solid ${accent}`, 
      }}
    >
      <h3 style={{ color: accent }}>{text}</h3>
    </div>
  );
};

export default ThemedComponent;
