import React, { useEffect, useRef, useState } from 'react'
import gsap, { Circ } from 'gsap';
import Canvas from '../Canvas';
import data from '../imagesarray'

const Home = ({data, ShowCanvas, growingRef, mainref}) => {
    const [showCanvas, setShowCanvas] = useState(ShowCanvas);

    useEffect(() => {
      const handleClick = (e) => {
        setShowCanvas((showCanvas) => {
          if (!showCanvas) {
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
          return !showCanvas;
        });
  
      }
  
      const headingElement = mainref.current;
      headingElement.addEventListener("click", handleClick);
      return () => headingElement.removeEventListener("click", handleClick)
  
    }, []);

  return (
    <>
      <span ref={growingRef} className='growing rounded-full block  fixed top-[20] left-[-20] w-1 h-1'></span>
      <div id='Home' className=' w-full relative min-h-screen pt-20 '>
        {showCanvas && data[0].map((canvasdets, index) => (
          <Canvas details={canvasdets} />
        ))}


        <div className='w-full h-screen relative z-[1]'>



          <div className='textcontaiener px-[20%] '>
            <div className='text w-[40%]'>
              <h3 className='text-3xl leading-[1.3]'> At Thirtysixstudio, we build immersive digital experiences for brands with a purpose.</h3>
              <p className=' text-md w-[160%] mt-10 font-bold'>We’re a boutique production studio focused on design, motion, and creative technology, constantly reimagining what digital craft can do for present-time ads and campaigns</p>
              <p className='mt-6 text-xl' >Scroll</p>
            </div>
          </div>
          <div className='w-full absolute bottom-20'>
            <h1 className='text-[18rem] text-center font-normal tracking-tighter leading-none' ref={mainref}>Thirtysixstudio</h1>
          </div>


        </div>
      </div>
    </>
  )
}

export default Home