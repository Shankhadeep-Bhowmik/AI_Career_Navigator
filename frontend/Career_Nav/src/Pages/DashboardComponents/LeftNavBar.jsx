import {useState} from 'react'
import { NavLink} from "react-router-dom"
import "./LeftNavBar.css";
const LeftNavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    {name:"Dashboard", href:"/dashboard"},
    {name:"Upload Resume", href:"/uploadResume"},
    {name:"Roadmap", href:"/roadmap"},
    {name:"Progress", href:"/progress"},
    {name:"Notification", href:"/notification"},
    {name:"Profile", href:"/profile"},
  ];
  return (
    <>
      {/* Mobile  top navbar with hamburger*/}
      <div className="mobile-navbar">
        <span className="mobile-brand"></span>
        <button className="hamburger-btn"
        onClick={()=>setIsOpen(!isOpen)}
        aria-label='Toggle Menu'
        >
          <svg className="hamburger-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {/* Dark backdrop overlay for mobile */}
      {
        isOpen && (
          <div className='dark-overlay' onClick={()=>setIsOpen(false)}></div>
        )
      }
      {/* Sidebar container */}
      <aside className={`sidebar ${isOpen ? "open":""}`}>
        <div className="sidebar-header">
          <span className="sidebar-brand">NaviAI</span>
          <button className='closeBtn' aria-label='Close Sidebar' onClick={()=>setIsOpen(false)}>X</button>
        </div>
        <div className="divider"></div>
        <nav className="sidebar-nav">
          {
            links.map((link) => (
              <NavLink
              to={link.href}
              end
              onClick={() => setIsOpen(false)}
              >
                <span className='link'>{link.name}</span>
              </NavLink>
            ))
          }
        </nav>
        <div className="divider"></div>
        <button type='button' className='signOutBtn'>Log Out</button>
      </aside>
    </>
  )
}

export default LeftNavBar
