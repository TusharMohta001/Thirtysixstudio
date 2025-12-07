import React from 'react'

const Foother = () => {
  return (
    <div id='footer' className="w-full relative bg-[#00000069] text-white py-8 px-4 mt-5">
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-between items-center">
          <div className="text-sm">
            <p>&copy; 2023 TusharMohta. All rights reserved.</p>
          </div>
          <div className="text-sm">
            <a href="mailto:info@thirtysixstudio.com" className="text-white hover:text-gray-300">info@thirtysixstudio.com</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Foother