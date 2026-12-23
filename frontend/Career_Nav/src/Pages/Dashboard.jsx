import React from 'react'
import LeftSideBar from './DashboardComponents/leftSideBar';
import "./Dashboard.css";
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
