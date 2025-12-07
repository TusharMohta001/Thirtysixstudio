import React, { useEffect, useRef, useState } from 'react'
import Canvas from './Canvas'
import data from './imagesarray'
import gsap, { Circ } from 'gsap';
import Lenis from 'lenis'
import { useGSAP } from '@gsap/react';
import Nabar from './Components/Nabar';
import About from './Components/About';
import Service from './Components/Service';
import Foother from './Components/Foother';
import Contact from './Components/Contact';

const App = () => {


  const [ShowCanvas, setShowCanvas] = useState(false);


  const mainref = useRef(null);
  const growingRef = useRef(null);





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

  
    const headingElement = mainref.current;
    headingElement.addEventListener("click", handleClick);
    return () => headingElement.removeEventListener("click", handleClick)


  }, []);




  // Loading funtion to load the Website
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      gsap.to(".loader", {
        y:-1000,
        duration: 1,
        onComplete: () => {
          setLoading(false);
          document.querySelector('.loader').style.display = 'none';
        }
      });
    }, 1500); 
    return () => clearTimeout(timer);
  }, []);



  // Add Lenis for Smooth Scrolling
  const lenis = new Lenis();
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);



  return (
    <>
      <div className="loader fixed top-0 left-0 w-full h-full bg-black flex justify-center items-center z-[99]">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-white mt-4 text-lg">Loading...</p>
        </div>
      </div>

      <Nabar/>
      <span ref={growingRef} className='growing rounded-full block  fixed top-[20] left-[-20] w-1 h-1'></span>
      <div id='Home' className=' w-full relative min-h-screen pt-20 '>
        {ShowCanvas && data[0].map((canvasdets, index) => (
          <Canvas details={canvasdets} key={index} />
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
      <About ShowCanvas={ShowCanvas} data={data} growingRef={growingRef} mainref={mainref} />
      <Service ShowCanvas={ShowCanvas} data={data} growingRef={growingRef} mainref={mainref} />
      <Contact ShowCanvas={ShowCanvas} data={data} growingRef={growingRef} mainref={mainref} />

   <Foother/>
    </>
  )
}

export default App