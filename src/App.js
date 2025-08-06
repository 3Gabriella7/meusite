import React from 'react';
        // CSS tradicional
//import Botao from './components/Botao';  
import styled from 'styled-components';
import Card from './view/Card';
import { GlobalStyle } from './styles/styledComponents';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  padding: 40px;
  align-items: center;

  @media(min-width: 768px){
    flex-direction: row;
    justify-content: center;
    gap: 40px;
  }
`


function App() {
  return (
    
    
  <>
  <GlobalStyle/>
  <h1 style={{textAlign: 'center', marginBottom: '5px'}}>Nails</h1>
  <Container>

   <Card
  img="https://i.pinimg.com/1200x/98/eb/bd/98ebbd3d6caccbe2777f2b63e2ff1bb6.jpg"
  titulo="Red Elegance"
  texto="Um clássico moderno: unhas vermelhas com acabamento brilhoso e formato amendoado. Ideal para quem ama sofisticação e destaque."
/>


    <Card
  img="https://i.pinimg.com/1200x/5b/9c/f3/5b9cf3b70dff67e541a254ec38efbc9a.jpg"
  titulo="Blue Ice"
  texto="Unhas azuis com acabamento frio e elegante. Um visual refrescante que transmite confiança e estilo em qualquer ocasião."
/>


   <Card
  img="https://i.pinimg.com/736x/ba/f8/d3/baf8d3363181b0c59c219c08ceeabd57.jpg"
  titulo="Freestyle Set"
  texto="Um mix criativo e ousado de cores, texturas e arte. Feitas para quem ama expressar personalidade nas pontas dos dedos."
/>


  </Container>
  </>
  );
}
export default App;
