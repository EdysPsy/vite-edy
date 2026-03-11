import { useState } from 'react'
import './App.css'
import FunctionalComponent from './Components/FunctionalComponent'



function App() {
  const [count, setCount] = useState(0)

  return (

    <>
    <div className="tela">
      <h1>Alo Mundo</h1>
      <img src="https://github.com/dgouvvea/Img/blob/main/RN/RNc.png?raw=true" alt="" className="titulo" />

      <FunctionalComponent />
 

      <footer>
      <img src="https://github.com/dgouvvea/Img/blob/main/RN/RNr.png?raw=true&quot; alt="" id="rodape" />
    </footer>
      </div>
    </>
  )
}



export default App
