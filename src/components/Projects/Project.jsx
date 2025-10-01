import React from 'react'
import Card from '../Card/Card'
import "./Project.css"
import va from "../../assets/va.png"
import fw from "../../assets/fw.png"
import cb from "../../assets/cb.png"
import tti from "../../assets/tti.png"
import br from "../../assets/br.png"
import ise from "../../assets/ise.png"
import gsap from "gsap"

import { useGSAP } from '@gsap/react'
import {ScrollTrigger} from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)


function Project() {
  useGSAP(()=>{
    gsap.from("#para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: "#para",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 80%",
        end:"top 30%"
      }
    
    })
    gsap.from(".slider ",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: ".slider  ",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 80%",
        end:"top 35%"
      }
    
    })
  })
 
  return (
    <div className="projects">
        <h1 id="para">Learning And Trying To Improve</h1>
        <div className="slider">
         <Card title="VRTUAL ASSISTANT" image={va}/>
         <Card title="  AI POWERED FITNESS WEBSITE" image={fw}/>
         <Card title="AI CHATBOT" image={cb}/>
         <Card title="TEXT TO IMAGE" image={tti}/>
         <Card title="AI BACKGROUND REMOVER" image={br}/>
         <Card title="IMAGE SEARCH ENGINE" image={ise}/>

        </div>
    </div>
  )
}

export default Project
