
import { useState } from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router'
import HomePage from './pages/Home/HomePage'
import SignUp from './pages/SignUp/SignUp'
import Login from './pages/LogIn/login'
import './App.css'
 


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  function LoginTrue() {
    setIsLoggedIn(true);
  }
  function LoginFalse() {
    setIsLoggedIn(false);
  }
  return (
    <>
      <Header LoggedIn={isLoggedIn} onLogin={LoginTrue} onLogout={LoginFalse} />
      <Routes>
        <Route path="/" element={<HomePage />} />  
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login onLogin={LoginTrue} />} />
      </Routes>
      
    </>
  )
}

export default App
