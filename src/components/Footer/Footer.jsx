import React from 'react'
import { FaTwitter, FaLinkedin, FaYoutube } from 'react-icons/fa';

const Footer = () => {

  // Smooth Scroll Function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className='text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]'>
      <div className='container mx-auto text-center'>
        <h2 className='text-xl font-semibold text-purple-500'>
          Vinay Barfa
        </h2>

        {/* Navigation Links */}
        <nav className='flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4'>
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Project", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className='hover:text-purple-500 text-sm sm:text-base my-1 cursor-pointer'
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className='flex flex-wrap justify-center space-x-4 mt-6'>
            {[
              { icon: <FaLinkedin/>, link: "https://www.linkedin.com/in/vinay-barfa-91824a299/"}              
            ].map((item, index) => (
              <a href={item.link}
              key={index}
              target='_blank'
              rel= 'noopener noreferrer'
              className='text-xl hover:text-purple-500 transition-transform transform hover:scale-110'
              >
                {item.icon}
              </a>
            ))}
        </div>

        {/* Copyright Text */}
        <a href="" 
        className='text-sm text-gray-400 mt-6'>
        © {new Date().getFullYear()} Vinay Barfa. All rights reserved.
        </a>
      </div>

    </footer>
  )
}

export default Footer
