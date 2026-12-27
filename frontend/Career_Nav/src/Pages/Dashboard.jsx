import React from 'react'
import LeftNavBar from "./DashboardComponents/LeftNavBar"
import "./Dashboard.css";
import MainPage from "./DashboardComponents/MainPage"
const Dashboard = () => {
  return (
    <div className='mainContainer'>
      <div className="leftSide">
        <LeftNavBar/>
      </div>
      <div className="rightSide">
        <MainPage/>
      </div>
    </div>
  )
}

export default Dashboard
