import React from 'react'
import con from "../../assets/contact.png"
import "./Contact.css"
import gsap from "gsap"

import { useGSAP } from '@gsap/react'
import {ScrollTrigger} from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

function Contact() {
  useGSAP(()=>{
    gsap.from(".leftcontact img",{
      x:-200,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: ".leftcontact img",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 80%",
        end:"top 30%"
      }
    
    })
    gsap.from(".rightcontact",{
      x:200,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger: {
        trigger: ".rightcontact",
        scroll: ".body", 
        scrub: 2,
        marker:false,
        start: "top 80%",
        end:"top 30%"
      }
    
    })
  })
  return (
    <div className="contact">
        <div className="leftcontact">
            <img src={con} alt="" />
        </div>
        <div className="rightcontact">
            <form action="https://formspree.io/f/mnnpyvdd" method="POST">
                <input name='Username' type="text" placeholder='Name' />
                <input name='Email' type="email" placeholder='E-mail Id' />
                <textarea name="Messaage" id="textarea" placeholder='Message Me'></textarea>
                <input type="submit" id="btn"  value={"Submit"}/>
            </form>
        </div>
    </div>
  )
}

export default Contact
