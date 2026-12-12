import React from "react";
import "./HowItWorks.css";
const HowItWorks = () => {
  return (
    <div className="howItWorksContainer h-[100vh] p-[30px]" id="how-it-works">
      <div className="topHeadings mb-[20px]">
        <h2 className="text-gray-400 text-[2.7rem] font-bold text-center">
          How It Works
        </h2>
        <p className="text-gray-400 text-[1.3rem] font-bold text-center">
          Your journey towards a better career starts with three simple steps.
        </p>
      </div>
      <div className="cards p-[25px] flex gap-[15px] justify-evenly">
        <div className="card  flex justify-center items-center flex-col gap-[15px] rounded-[10px] ">
          <div className="logo p-[8px] bg-blue-800 rounded-[10px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-10 text-amber-300"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12-3-3m0 0-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
              />
            </svg>
          </div>
          <p className="text-white text-[1.2rem] font-bold">01</p>
          <p className="text-white text-[1.2rem] font-bold">Upload Resume</p>
          <p className="text-white text-[1.2rem] text-center">
            Upload your resume and select your target career.
          </p>
        </div>
        <div className="card   flex justify-center items-center flex-col gap-[15px] rounded-[10px]">
          <div className="logo p-[8px] bg-blue-800 rounded-[10px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="size-10 text-amber-300"
            >
              <path d="M8 10a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
              <path
                fillRule="evenodd"
                d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V7.621a1.5 1.5 0 0 0-.44-1.06l-4.12-4.122A1.5 1.5 0 0 0 11.378 2H4.5Zm5 5a3 3 0 1 0 1.524 5.585l1.196 1.195a.75.75 0 1 0 1.06-1.06l-1.195-1.196A3 3 0 0 0 9.5 7Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <p className="text-white text-[1.2rem] font-bold">02</p>
          <p className="text-white text-[1.2rem] font-bold">Analyze Skills</p>
          <p className="text-white text-[1.2rem] text-center">
            Discover your existing skills and identify missing ones.
          </p>
        </div>
        <div className="card  flex justify-center items-center flex-col gap-[15px] rounded-[10px]">
          <div className="logo p-[8px] bg-blue-800 rounded-[10px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="size-10 text-amber-300"
            >
              <path
                fillRule="evenodd"
                d="M8.157 2.176a1.5 1.5 0 0 0-1.147 0l-4.084 1.69A1.5 1.5 0 0 0 2 5.25v10.877a1.5 1.5 0 0 0 2.074 1.386l3.51-1.452 4.26 1.762a1.5 1.5 0 0 0 1.146 0l4.083-1.69A1.5 1.5 0 0 0 18 14.75V3.872a1.5 1.5 0 0 0-2.073-1.386l-3.51 1.452-4.26-1.762ZM7.58 5a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-1.5 0v-6.5A.75.75 0 0 1 7.58 5Zm5.59 2.75a.75.75 0 0 0-1.5 0v6.5a.75.75 0 0 0 1.5 0v-6.5Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <p className="text-white text-[1.2rem] font-bold">03</p>
          <p className="text-white text-[1.2rem] font-bold">Get Roadmap</p>
          <p className="text-white text-[1.2rem] text-center">
            Receive a personalized learning plan to improve your skills.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
