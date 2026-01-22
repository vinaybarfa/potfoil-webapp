import React from 'react'
import { TypeAnimation } from "react-type-animation";
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile.jpg';
const About = () => {
  return (
    <section
      id='about'
      className='py-4 px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32'>
      <div className='flex flex-col-reverse md:flex-row justify-between items-center'>
        {/* left side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/*  Greeting */}
          <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'>
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight'>
            Vinay Barfa
          </h2>
          {/* Skill heading with typing effect */}
          <h3 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight'>
            <span className='text-white'>I am a </span>
            <TypeAnimation
              sequence={[
                "Fullstack Developer",
                1500,
                "Java Backend Developer",
                1500,
                "Coder",
                1500,
              ]}
              speed={50}
              repeat={Infinity}
              className="inline-block text-[#8245ec]"
            />
          </h3>
          {/* About me paragraph */}
          <p className='text-gray-400 text-base sm:text-lg md:text-lg  mt-8 leading-relaxed'>
            I am a passionate Full Stack Developer and Computer Science student with a strong foundation in Java, Spring Boot, React, and modern web technologies. I enjoy building responsive, user-friendly applications and solving real-world problems through clean and efficient code. With hands-on experience in developing projects like task management and attendance systems, I continuously strive to improve my technical skills and stay updated with the latest industry trends. I am motivated, detail-oriented, and eager to contribute to impactful software solutions while growing as a professional developer.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1rk2n1-RcHCv7D81kmLkuLrp_T0Gv4KGu/view?usp=sharing" target='_blank'
            rel='noopener noreferrer'
            className='inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 scale-105 hover:text-gray-700 flex items-center'
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 2px #8245ec , 0 0 2px #8245ec, 0 0 40px #8245ec'
            }}
          >DOWNLOAD CV </a>
        </div>
        {/* Right Side */}
        <div className='md:w-1/2 flex justify-center md:justify-end'>
          <Tilt
          className='w-48 h-48 sm:w-64 sm:h-64 sm:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full'
          tiltMaxAngleX={20}
          tiltMaxAngleY={20}
          perspective={1000}
          scale={1.05}
          transitionSpeed={1000}
          gyroscope={true}>
            <img src={profileImage} alt="Vinay Barfa"
              className='w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236, 0.5)]'
            />
          </Tilt>
        </div>
      </div>
    </section>
  )
}

export default About
