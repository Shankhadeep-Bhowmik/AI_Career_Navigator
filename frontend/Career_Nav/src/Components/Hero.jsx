import { TypeAnimation } from "react-type-animation";
import {useNavigate} from "react-router-dom";
import "./Hero.css";
import HeroImg from "../assets/Home.png";
const Hero = () => {
  const navigate = useNavigate();
  const handleAuthClick = () => {
    navigate('/signup');
  }
  return (
    <div className="hero bg-blue-950 " id="hero">
      <div className="headings ">
        <p className="text-5xl font-bold mb-[25px] md:text-5xl">
          Your Career Journey,
          <br />
          <TypeAnimation
            sequence={[
              "Powered by AI.",
              2000, // Waits 2 seconds
              "Tailored to Your Skills.",
              2000,
            ]}
            wrapper="span"
            speed={50} // Typing speed
            repeat={Infinity} // Loops forever
            className="text-amber-400" // Highlights the dynamic text in gold/yellow
          />
        </p>
        <p className="text-[1.3rem] font-bold">
          Discover your skills, identify career gaps, and get a personalized
          learning roadmap to move closer to your dream career.
        </p>
        <button className="getStartedBtn p-[5px] rounded-[5px] mt-[20px]" onClick={handleAuthClick}>Get Started</button>
      </div>
      <div className="img flex items-center mr-[20px]">
        <img src={HeroImg} alt="Hero Image" className="rounded-full "/>
      </div>
    </div>
  );
};

export default Hero;
