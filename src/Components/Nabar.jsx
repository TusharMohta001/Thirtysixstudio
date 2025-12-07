import React from 'react'

const Nabar = () => {
  return (
    <nav id='nav' className=" fixed flex  z-[9] bg-[#00000069] w-full justify-between items-center p-4 ">
    <div className="text-white text-xl font-bold">Thirtysixstudio</div>
    <ul className="flex space-x-16">
      {['Home', 'About', 'Service', 'Contact'].map((link, index) => (
        <li key={index} className="text-white hover:text-gray-300 ">
          <a href={`#${link}`}>{link}</a>
        </li>
      ))}
    </ul>
  </nav>
  )
}

export default Nabar