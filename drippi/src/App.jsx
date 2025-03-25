import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Layout from './Components/Layout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Layout />
    </>
  )
}

export default App
