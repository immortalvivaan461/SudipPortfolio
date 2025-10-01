import React from "react";
import "./Home.css";
import man from "../../assets/man.png";
import { Typewriter } from "react-simple-typewriter";
import {useGSAP} from "@gsap/react"
import gsap from "gsap"

function Home() {
  useGSAP(()=>{
    let tl1=gsap.timeline();
    tl1.from(".line1",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line2",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line3",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".righthome img",{
      x:100,
      duration:1,
      opacity:0
   })
   })
  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">SUDIP LAL</div>
          <div className="line3">
            <Typewriter
              words={["A Web Developer", "A Software Engineer", "A Programmer"]}
              loop={0} // 0 = infinite
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={150}
              delaySpeed={1000}
              
            />
          </div>
          <button>Hire Me</button>
        </div>
      </div>
      <div className="righthome">
        <img src={man} alt="" />
      </div>
    </div>
  );
}

export default Home;
