import React from 'react'
import "./Dashboard.css";
import LeftSideBar from "./DashboardComponents/LeftSideBar";
const Dashboard = () => {
  return (
    <div className='dashboardContainer'>
      <div className="leftColumn">
        <LeftSideBar/>
      </div>
      <div className="rightColumn"></div>
    </div>
  )
}

export default Dashboard
