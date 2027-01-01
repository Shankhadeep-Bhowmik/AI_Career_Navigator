import React from "react";
import "./MainPage.css";
const MainPage = () => {
  return (
    <div className="mainComponent">
      <div className="pageTitle text-[2rem] text-[#242222e3] font-bold mb-[15px]">Dashboard</div>
      <div className="welcome-section">
        <div className="messageSection">
          <p className="message font-bold">Welcome back Rahul!</p>
          <p className="text-[1rem] font-bold text-[rgba(12,97,223,0.884)]">
            Here's your career preparation overview.
          </p>
          <p className="text-[1rem] font-bold text-[rgba(12,97,223,0.884)]">
            Full-Stack Developer
          </p>
        </div>
      </div>

      <div className="element1">
        <div className="target">
          <div className="targetHeading">Career Readiness</div>
          <img
            src="https://png.pngtree.com/png-vector/20220823/ourmid/pngtree-trophy-cup-vector-icon-winner-symbol-trophy-logo-trophy-eps-isolated-trophy-vector-png-image_38640630.png"
            alt="Target Logo"
            className="targetLogo"
          />
          <p className="targetPercentageValue">60%</p>
        </div>
        <div className="roadmapProgress">
          <div className="roadmapHeading">Roadmap Progress</div>
          <img
            src="https://www.shutterstock.com/image-vector/roadmap-icon-vector-logo-sign-260nw-2663942707.jpg"
            alt="Roadmap Logo"
            className="roadmapLogo"
          />
          <p className="roadmapValue">10/20</p>
        </div>
      </div>

      <div className="element2">
        <div className="skillCompleted">
          <img src="https://png.pngtree.com/png-clipart/20230122/original/pngtree-3d-green-check-mark-icon-png-image_8926829.png" alt="Skill Completed Logo" />
          <div className="skillCompleteHeading">
            Skills Completed
          </div>
          <div className="skillList">
            {/* Here list of skills will be display from backend afterwards using .map*/}
            {/* this list is scrollable vertically */}
            <ol>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
            </ol>
          </div>
        </div>
        <div className="skillImprove">
          <img src="https://media.istockphoto.com/id/2187232788/vector/innovation-technology-implement-process-optimize-tech-efficient-production-outline-icon-line.jpg?s=612x612&w=0&k=20&c=62S4fvLj_-8ADRqf23Fg7jgOLcNzciwt_UcoPn_Stog=" alt="Skill improve Logo" />
          <div className="skillImproveHeading">
            Skills Needs Improvements
          </div>
          <div className="skillList">
            {/* Here list of skills will be display from backend afterwards using .map*/}
            {/* this list is scrollable vertically */}
            <ol>
              <li>Node.js</li>
              <li>Tailwind CSS</li>
              <li>React.js</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
