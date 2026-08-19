import { useState } from 'react'

import axios from 'axios';

import { Header } from './components/Header'
import { Button } from './components/Button'
import { Container } from './components/Container'
import { Input } from './components/Input.jsx'
import './App.css'

function App() {
  const [conteudo, setConteudo] = useState('Aqui é onde aparecerá as informações');

  const [id, setId] = useState('');

  const getItems = async () => {
    try {
      const response = await axios.get('http://localhost:3600/dispositivos');
      const data = await response.data

      setConteudo(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error("Erro ao buscar dispositivos:", error);

      setConteudo("Erro ao carregar os dados.");
    }
  }

  const getItem = async () => {
    try {
      const response = await axios.get(`http://localhost:3600/dispositivos/${id}`)
      const data = response.data

      setConteudo(JSON.stringify(data, null, 2))
    } catch (error) {
      console.error("Erro ao buscar dispositivos:", error);

      setConteudo("Erro ao carregar os dados.");
    }
  }

  return (
    <>
      <Header/>
      <div className='mx-[25%] flex flex-col justify-start px-[10%] bg-[#555555] rounded-sm'>
      <Button text='/GET Todos os Dispositivos' func={getItems}/>
      <Input innertxt='Coloque aqui o ID' type='number' value={id} onChange={(e) => setId(e.target.value)}/>
      <Button text='/GET por Id' func={getItem}/>
      <Container text={conteudo}/>
      </div>
    </>
  )
}

export default App
