import { useState } from 'react'
import { Header } from './components/Header'
import { Button } from './components/Button'
import { Container } from './components/Container'
import './App.css'

function App() {

  return (
    <>
      <Header/>
      <Button text='/GET Todos os Dispositivos'/>
      <Container/>
    </>
  )
}

export default App
