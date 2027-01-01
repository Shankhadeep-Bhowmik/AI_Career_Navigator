import {useState} from 'react'
import "./Roadmap.css"
import LeftNavBar from "./LeftNavBar.jsx"

const careerRoadmaps = {
  "Frontend Developer": {
    description: "Build responsive, interactive user interfaces for modern web applications.",
    subjects: ["HTML", "CSS", "JavaScript", "Git & GitHub", "React.js", "Tailwind CSS", "TypeScript"],
  },
  "Full-Stack Developer": {
    description: "Develop both client-side interfaces and server-side APIs with databases.",
    subjects: ["HTML", "CSS", "JavaScript", "Git & GitHub", "React.js", "Node.js", "Express.js", "MongoDB"],
  },
  "Software Developer": {
    description: "Design, build, and test reliable software systems and core algorithms.",
    subjects: ["Programming Fundamentals", "Object-Oriented Programming", "Data Structures & Algorithms", "Git & GitHub", "Databases (SQL)", "Operating Systems", "Software Testing"],
  },
  "AI/ML Engineer": {
    description: "Build, train, and deploy machine learning and artificial intelligence models.",
    subjects: ["Python", "NumPy & Pandas", "Linear Algebra & Statistics", "Data Visualization", "Machine Learning", "Deep Learning", "Model Deployment"],
  },
  "Data Scientist": {
    description: "Analyze complex datasets to uncover insights and build predictive models.",
    subjects: ["Python", "SQL", "Statistics & Probability", "Pandas & NumPy", "Data Cleaning & EDA", "Data Visualization", "Machine Learning"],
  },
  "DevOps Engineer": {
    description: "Automate builds, deployments, and cloud infrastructure for reliable delivery.",
    subjects: ["Linux Fundamentals", "Networking Basics", "Git & GitHub", "Docker", "CI/CD Pipelines", "Cloud Computing (AWS)", "Kubernetes"],
  },
};

const Roadmap = () => {
  const [selectedCareer, setSelectedCareer] = useState("");
  const [generatedCareer, setGeneratedCareer] = useState("");

  function handleGenerate(){
    if(!selectedCareer){
      return;
    }
    setGeneratedCareer(selectedCareer);
  }
  return (
    <div className='roadmapContainer'>
      <LeftNavBar/>
      <div className="roadmapContent">
        <header className='roadmapHeader'>
          <h2 className='roadmapTitle'>Roadmap</h2>
          <p className='roadmapSubtitle'>Your personalized learning journey.</p>
        </header>

        <div className="careerSelectorBar">
          <select
          className='careerDropdown'
          value={selectedCareer}
          onChange={(e) => setSelectedCareer(e.target.value)}
          >
            <option value="">--Select Target Career--</option>
            {
              Object.keys(careerRoadmaps).map((career) => (
                <option key={career} value={career}>{career}</option>
              ))
            }
          </select>
          <button
          type='button'
          className='generateBtn'
          onClick={handleGenerate}
          disabled={!selectedCareer}
          >Generate Roadmap</button>
        </div>
        {
          generatedCareer ? (
          <div className="generatedPlaceholder">
            <p>Generated Roadmap for: <strong>{generatedCareer}</strong></p>
            <p className="careerDescription">{careerRoadmaps[generatedCareer].description}</p>
            <div className="subjectsName">
              <ul className='listsSubjectsContainer'>
              {
                careerRoadmaps[generatedCareer].subjects.map((subject) => (
                  <li key={subject} className='subjectItem'>{subject}</li>
                ))
              }
              </ul>
            </div>
          </div>
          ):(
          <div className="emptyStateBox">
            <p>Select your target career to generate your roadmap.</p>
          </div>
          )
        }
      </div>
    </div>
  )
}

export default Roadmap
