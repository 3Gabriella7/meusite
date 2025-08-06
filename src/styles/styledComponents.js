
import { createGlobalStyle } from "styled-components";
export const GlobalStyle = createGlobalStyle`
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body{
    font-family: 'Arial', sans-serif;
    background-color: #f4f4f4;
    color: #333;
}

`;

function GlobalStyles() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Olá, React!</h1>
      <p>Esse parágrafo usa estilo do App.css.</p>
    </div>
  );
}

export default GlobalStyles;