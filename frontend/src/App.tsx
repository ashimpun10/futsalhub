

import Header from './components/Header'
import './App.css'
import { Route, Routes } from 'react-router'
import HomePage from './pages/Home/HomePage'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />  
      </Routes>
      
    </>
  )
}

export default App
