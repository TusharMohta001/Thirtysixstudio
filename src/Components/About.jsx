import React, { useEffect, useRef, useState } from 'react'
import gsap, { Circ } from 'gsap';
import Canvas from '../Canvas';
import data from '../imagesarray'

const About = ({ShowCanvas, data, growingRef}) => {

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
    <>
    <div id='About' className='w-full h-screen   mt-20 px-10 relative mb-20'>

    {ShowCanvas && data[1].map((canvasdets, index) => (
          <Canvas details={canvasdets} key={index} />
        ))}
        <div className=' relative '>
          <h1 className='text-8xl mt-10 leading-[1.2] pt-10'>About The Brand</h1>
          <p className='mt-10 text-2xl w-[80%] leading-[1.8]'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat sint, quia provident neque qui modi nam reiciendis ipsum, illo molestiae, nobis at hic ab? Amet nemo, alias error praesentium omnis quos rerum voluptas eaque eligendi officia eos! Sit tempora ea reprehenderit temporibus quis? Ducimus, quod.</p>

        </div>
        <div className="flex gap-8 items-center justify-evenly">
          <img 
            className="w-[17%] mt-10 transition-all duration-300 hover:scale-110 hover:rotate-3 hover:shadow-2xl" 
            src="https://images.unsplash.com/photo-1592838948611-69071139f9e9?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Creative work sample 1" 
          />
          <img 
            className="w-[17%] mt-10 transition-all duration-300 hover:scale-110 hover:rotate-3 hover:shadow-2xl" 
            src="https://images.unsplash.com/photo-1605478328994-f93e98217da7?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Creative work sample 1" 
          />
          <img 
            className="w-[17%] mt-10 transition-all duration-300 hover:scale-110 hover:rotate-3 hover:shadow-2xl" 
            src="https://images.unsplash.com/photo-1581084243124-209fc8f93cf6?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Creative work sample 1" 
          />
          <img 
            className="w-[17%] mt-10 transition-all duration-300 hover:scale-110 hover:rotate-3 hover:shadow-2xl" 
            src="https://images.unsplash.com/photo-1555448248-2571daf6344b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Creative work sample 1" 
          />
         
        </div>
      </div>
      </>

  )
}

export default About