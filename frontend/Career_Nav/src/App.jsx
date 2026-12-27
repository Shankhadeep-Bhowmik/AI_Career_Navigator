import React from 'react'
import Home from './Pages/Home'
import SignUp from './Pages/Authentication/SignUp'
import SignIn from './Pages/Authentication/SignIn'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Dashboard from './Pages/Dashboard'



const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='/signin' element={<SignIn/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
        </Routes>
      </BrowserRouter>      
    </div>
  )
}

export default App
