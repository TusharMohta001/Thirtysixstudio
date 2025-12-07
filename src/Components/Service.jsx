import React, { useEffect, useRef, useState } from 'react'
import gsap, { Circ } from 'gsap';
import Canvas from '../Canvas';
import data from '../imagesarray'
const Service = ({ShowCanvas, data, growingRef}) => {

    useEffect(() => {
        const handleClick = (e) => {
          setShowCanvas((ShowCanvas) => {
            if (!ShowCanvas) {
              gsap.set(growingRef.current, {
                top: e.clientY,
                left: e.clientX,
              });
      
              gsap.to("body", {
                color: "#000",
                duration: 1.2,
                ease: "power2.inOut"
      
              })
      
      
              gsap.to(growingRef.current, {
                scale: 1000,
                duration: 2,
                ease: "power2.inOut",
      
      
      
              })
            }
            else {
              gsap.to("body", {
                color: "#fff",
                backgroundColor: "#000",
                duration: 0.2,
                ease: "power2.inOut",
                onComplete: () => {
                  gsap.to(growingRef.current, {
                    scale: 0,
                    clearProps: "all",
                  })
                }
              })
            }
            return !ShowCanvas;
          });
      
        }
      
     
      
      }, []);

  return (
    <div id="Service" className="w-full relative  max-h-screen px-10 py-10 ">
    {ShowCanvas && data[2].map((canvasdets, index) => (
        <Canvas details={canvasdets} key={index}  />
      ))}
      <div className="relative ">
        <h2 className="text-6xl  mb-16">Our Services</h2>
        <div className="grid grid-cols-1 gap-8">
          {[
            {
              title: "Digital Design",
              content: "We create stunning digital designs that capture attention and communicate your brand's message effectively. Our design process combines creativity with strategic thinking to deliver impactful visual solutions."
            },
            {
              title: "Motion Graphics", 
              content: "From animated logos to full video productions, our motion graphics bring stories to life. We use cutting-edge animation techniques to create engaging visual content that resonates with your audience."
            },
            {
              title: "Web Development",
              content: "Our web development team builds responsive, performant websites and applications. We focus on creating seamless user experiences while ensuring technical excellence under the hood."
            },
            {
              title: "Brand Strategy",
              content: "We help define and refine your brand identity through comprehensive strategy development. This includes market research, positioning, and creating cohesive brand guidelines."
            },
            {
              title: "Creative Consulting",
              content: "Our experienced team provides creative consulting services to help you navigate complex design challenges and make informed decisions about your digital presence."
            }
          ].map((service, index) => (
            <div 
              key={index}
              className="border-t border-white py-8 cursor-pointer"
              onClick={() => {
                const content = document.getElementById(`content-${index}`);
                const isOpen = content.style.maxHeight !== "0px" && content.style.maxHeight !== "";
                
                // Close all other sections
                document.querySelectorAll('[id^="content-"]').forEach(el => {
                  el.style.maxHeight = "0px";
                  el.style.opacity = "0";
                });
                
                // Toggle current section
                if (!isOpen) {
                  content.style.maxHeight = content.scrollHeight + "px";
                  content.style.opacity = "1";
                }
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-3xl ">{service.title}</h3>
                <span className="text-2xl">+</span>
              </div>
              <div 
                id={`content-${index}`}
                className="overflow-hidden transition-all duration-500"
                style={{maxHeight: "0px", opacity: 0}}
              >
                <p className="pt-6 text-xl text-white/70">
                  {service.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Service