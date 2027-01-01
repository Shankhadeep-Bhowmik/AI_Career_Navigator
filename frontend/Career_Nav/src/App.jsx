import React from 'react'
import Home from './Pages/Home'
import SignUp from './Pages/Authentication/SignUp'
import SignIn from './Pages/Authentication/SignIn'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Dashboard from './Pages/Dashboard'
import UploadResume from './Pages/DashboardComponents/UploadResume'
import Roadmap from './Pages/DashboardComponents/Roadmap'
import Progress from './Pages/DashboardComponents/Progress'
import Notification from './Pages/DashboardComponents/Notification'
import Profile from './Pages/DashboardComponents/Profile'




const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='/signin' element={<SignIn/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/uploadResume' element={<UploadResume/>}/>
          <Route path='/roadmap' element={<Roadmap/>}/>
          <Route path='/progress' element={<Progress/>}/>
          <Route path='/notification' element={<Notification/>}/>
          <Route path='/profile' element={<Profile/>}/>
        </Routes>
      </BrowserRouter>      
    </div>
  )
}

export default App
