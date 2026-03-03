

import Header from './components/Header'
import { Route, Routes } from 'react-router'
import HomePage from './pages/Home/HomePage'
import SignUp from './pages/SignUp/SignUp'
import Login from './pages/LogIn/login'
import './App.css'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />  
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      
    </>
  )
}

export default App
