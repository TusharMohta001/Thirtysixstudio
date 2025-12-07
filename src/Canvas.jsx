import { useEffect, useRef, useState } from "react"
import images from "./images";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";




const Canvar = ({details}) => {

  
  const {startIndex,numImages,duration,size, top, left, zIndex} = details;

  const [index, setindex] = useState({value : startIndex});
  const canvasRef = useRef(null)


  useGSAP(()=>{
    gsap.to(index,{
      value: startIndex + numImages-1,
      duration:duration,
      repeat: -1,
      ease:"liner",
      onUpdate:()=>{
        setindex({value:Math.round(index.value)})
      },
    });
    gsap.from(canvasRef.current,{
      opacity:0,
      duration:1,
      ease:"power2.inOut"
    });
  });


  useEffect(()=>{
    const scale = window.devicePixelRatio;

  const canvas = canvasRef.current;
  const ctx = canvas.getContext('2d');
  const img = new Image();
  img.src = images[index.value];
  img.onload = function() {
   canvas.width = img.width+scale;
   canvas.height = img.height*scale;

   ctx.drawImage(img,0,0);
  };
  },[index])

  return (
 
    <canvas    data-scroll
    data-scroll-speed={
    Math.random().toFixed(1)
    } ref={canvasRef} className=" absolute" id="canvas" style={{width: `${size*1.4}px`, height: `${size*1.4}px`, top: `${top}%`, left: `${left}%`, zIndex: `${zIndex}`}}>

    </canvas>
  )
}

export default Canvar