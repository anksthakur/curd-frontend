
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Signup from './components/Signup'
import Signin from './components/Signin'
import User from './components/User'

function App() {

  return (
   <>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/signup' element={<Signup/>} />
      <Route path='/signin' element={<Signin/>} />
      <Route path='/user' element={<User/>} />
    </Routes>
    
   </>
  )
}

export default App
