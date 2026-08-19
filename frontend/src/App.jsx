import { useState } from 'react'

import axios from 'axios';

import { Header } from './components/Header'
import { GetArea } from './components/GetArea';
import { PostArea } from './components/PostArea';
import './App.css'

function App() {
  return (
    <>
      <Header/>
      <GetArea />
      <PostArea />
    </>
  )
}

export default App
