import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Layout from './Components/Layout'
import Root from './Routes/Root'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Root />
      <Layout />
    </>
  )
}

export default App
