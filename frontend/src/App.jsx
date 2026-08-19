import { useState } from 'react'

import { getItems } from './scripts/get.js'

import { Header } from './components/Header'
import { Button } from './components/Button'
import { Container } from './components/Container'
import { Input } from './components/Input.jsx'
import './App.css'

function App() {
  const [conteudo, setConteudo] = useState('Aqui é onde aparecerá as informações');

  const handleItems = async () => {
    try {
      const data = await getItems();

      setConteudo(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error("Erro ao buscar dispositivos:", error);

      setConteudo("Erro ao carregar os dados.");
    }
  }

  return (
    <>
      <Header/>
      <div className='mx-[25%] flex flex-col justify-start px-[10%] bg-[#555555]'>
      <Button text='/GET Todos os Dispositivos' onClick={handleItems}/>
      <Input innertxt='Coloque aqui o ID' type='number' value='deviceId'/>
      <Button text='/GET por Id'/>
      <Container text={conteudo}/>
      </div>
    </>
  )
}

export default App
