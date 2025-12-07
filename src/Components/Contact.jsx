import React, { useEffect, useRef, useState } from 'react'
import gsap, { Circ } from 'gsap';
import Canvas from '../Canvas';
import data from '../imagesarray'

const Contact = ({ShowCanvas, data, growingRef}) => {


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
    <div id='Contact' className="min-h-screen overflow-hidden relative mt-20 flex items-center justify-center px-4 py-20 ">
    {ShowCanvas && data[4].map((canvasdets, index) => (
        <Canvas details={canvasdets} key={index} />
      ))}
      <div className="w-full border-2 p-20  max-w-4xl relative z-[1]">
        <h2 className="text-5xl font-light mb-12">Contact Us</h2>
        
        <form className="space-y-8">
          <div className="space-y-4">
            <div>
              <input 
                type="text"
                placeholder="Name"
                className="w-full bg-transparent border border-white/20 p-4 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>
            
            <div>
              <input 
                type="email"
                placeholder="Email"
                className="w-full bg-transparent border border-white/20 p-4 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>

            <div>
              <textarea
                rows="4"
                placeholder="Message"
                className="w-full bg-transparent border border-white/20 p-4 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors resize-none"
              ></textarea>
            </div>
          </div>

          <button 
            type="submit"
            className="px-8 py-4 border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact