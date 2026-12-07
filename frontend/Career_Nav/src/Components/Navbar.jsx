import {useState} from 'react'
import logoImg from "../assets/AI_Career_Nav_LOGO.png"
import "./Navbar.css";
const Navbar = () => {

  return (
    <>
      <nav className='navbar'>
        <div className="navbar-brand flex p-3 items-center gap-3">
          <img src={logoImg} 
          alt="Logo Image" 
          className='h-10 w-auto object-contain rounded-4xl'/>
          <span className='text-4xl font-bold text-blue-600 nav_heading'>Career Navigator</span>
        </div>
        <div className="buttons">
          <button className="button">Home</button>
          <button className="button">Features</button>
          <button className="button">How It Works</button>
          <button className="button signupBtn bg-amber-500 ">Sign Up/Sign In</button>
        </div>
      </nav>
    </>
  )
}

export default Navbar
