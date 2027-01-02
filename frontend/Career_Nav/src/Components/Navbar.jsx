import { useState } from "react";
import {useNavigate} from "react-router-dom"
import logoImg from "../assets/AI_Career_Nav_LOGO.png";
import "./Navbar.css";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const handleAuthClick = () => {
    setIsOpen(false);
    navigate("/signup");
  }
  return (
    <>
      <nav className="navbar relative">
        <div className="navbar-brand flex p-3 items-center gap-2">
          <img
            src={logoImg}
            alt="Logo Image"
            className="h-6 w-auto object-contain rounded-4xl md:h-10"
          />
          <span className="text-2xl font-bold text-blue-500 nav_heading md:text-4xl whitespace-nowrap">
            NaviAI
          </span>
        </div>
        {/* Desktop buttons (Hidden on small screen , flex on medium + screens) */}
        <div className="hidden md:flex items-center gap-4 mr-3">
          {/* <a className="button whitespace-nowrap" href="#hero">Home</a> */}
          <a className="button whitespace-nowrap" href="#how-it-works">How It Works</a>
          <a className="button whitespace-nowrap" href="#features">Features</a>
          <button className="button signupBtn bg-amber-500 whitespace-nowrap" onClick={handleAuthClick}>
            Sign Up/Sign In
          </button>
        </div>
        {/* Hamburger button for small screen */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden mr-4 p-2 text-white focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            // X Close icon
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Three line hamburger
            <svg
              className="w-7 h-7 border rounded-[5px] p-[2px]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
        {/* Mobile drop down menu (Vertical list : hamburger clicked) */}
        {isOpen && (
          <div className="md:hidden absolute top-full right-0 w-60 bg-[#364ed5] flex flex-col items-start px-6 py-4 gap-3 shadow-lg border-t border-blue-900/50 z-50">
            <div className="md:hidden absolute top-full left-0 w-full bg-[#321d86] flex flex-col items-start px-6 py-4 gap-3 shadow-lg border-t border-blue-900/50 z-50">
              {/* <a className="button w-full text-left" onClick={()=>setIsOpen(false)} href="#hero">Home</a> */}
              <a className="button w-full text-left" onClick={()=>setIsOpen(false)} href="#how-it-works">How It Work</a>
              <a className="button w-full text-left" onClick={()=>setIsOpen(false)} href="#features">Features</a>
              <button className="button signupBtn bg-amber-500 w-full text-center mt-1" onClick={handleAuthClick}>
                Sign Up/Sign In
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
