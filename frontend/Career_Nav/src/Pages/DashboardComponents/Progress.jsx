import React from "react";
import "./Progress.css";
import LeftNavBar from "./LeftNavBar.jsx";

// Static sample data placed outside the component so it isn't recreated on every render
const skills = [
  { name: "HTML", progress: 100 },
  { name: "CSS", progress: 85 },
  { name: "JavaScript", progress: 70 },
  { name: "React.js", progress: 50 },
  { name: "Git & GitHub", progress: 40 },
];

const Progress = () => {
  const overallPercentage = 65;

  return (
    <div className="progressContainer">
      <LeftNavBar />

      <div className="progressContent">
        <h2 className="progressHeading">Progress</h2>
        <p>Track your learning journey</p>

        {/* Overall Progress Card */}
        <div className="overallProgress">
          <h3>Overall Progress</h3>
          <h3>{overallPercentage}%</h3>
          <div className="progressTrack">
            <div
              className="progressFill"
              style={{ width: `${overallPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Individual Skill Progress Card */}
        <div className="skillProgress">
          <h3>Skill Progress</h3>
          {skills.map((skill, index) => (
            <div className="skillItem" key={index}>
              <div className="skillInfo">
                <span>{skill.name}</span>
                <span>{skill.progress}%</span>
              </div>

              <div className="progressTrack">
                <div
                  className="progressFill"
                  style={{ width: `${skill.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Progress;
