import React from 'react'
import "./About.css"
import Card from '../Card/Card';
import mern from "../../assets/FrontendDevelopment.webp"
import java from "../../assets/java.png"
import dsa from "../../assets/dsa.png"
import gsap from "gsap"

import { useGSAP } from '@gsap/react'
import {ScrollTrigger} from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)
function About() {
  useGSAP(() => { 
    gsap.from(".circle",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: ".circle",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 60%",
        end:"top 30%"
      }
   
    })
    gsap.from(".line",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: ".line",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".aboutdetails h1",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: ".aboutdetails h1",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 60%",
        end:"top 30%"
      }
    
    })
    gsap.from(".aboutdetails ul",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: ".aboutdetails ul",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 60%",
        end:"top 40%"
      }
    
    })
    gsap.from(".rightabout ",{
      x:200,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: ".rightabout  ",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 60%",
        end:"top 30%"
      }
    
    })
  })
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
       
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li>
                <span>NAME</span> : SUDIP LAL
              </li>
              <li>
                <span>AGE</span> : 21 Years
                </li>
              <li>
                <span>GENDER</span> : MALE
              </li>
              <li><span>LANGUAGE KNOWN</span> : HINDI, ENGLISH</li> 
            </ul>
          </div>
          <div className="  education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>DEGREE</span> : B.TECH
              </li>
              <li>
                <span>BRANCH</span> : Computer Science & Engineering
                </li>
              <li>
                <span>CGPA</span> : Ongoing
              </li> 
            </ul>
          </div>
          <div className="skills">
            <h1>SKILLS</h1>
            <ul>
              <li>
              FRONTEND DEVELOPER
              </li>
              <li>
                JAVA
                </li>
              <li>
                DSA
              </li>
              
            </ul>
          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title={"FRONTEND DEVELOPER"}image={mern}/>
        <Card title={"JAVA"} image={java}/>
        <Card title={"DSA"} image={dsa}/>
      </div>
    </div>
  );
}

export default About;