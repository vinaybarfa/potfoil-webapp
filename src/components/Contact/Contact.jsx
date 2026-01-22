import React, { useRef } from 'react'
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [isSend, setIsSend] = useState(false);
  const sendEmail = (e) => {
      e.preventDefault();
      emailjs
      .sendForm(
        "service_2ornozm", // Service ID
        "template_hcud1i7",  // Templete ID
        form.current,
        "r6tUJ47tpO2ca-Ydm" // Public Key
      )
      .then(
        () => {
          setIsSend(true);
          form.current.reset(); // Reset form after send the email
          toast.success("Message send successfully! ✅", {
            position: 'top-right',
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: 'dark',
          });
        },
        (error) => {
          toast.error("Error Sending Message.", error);
          toast.error("Failed to send Message. Please Try Again", {
            position: 'top-right',
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: 'dark',
          });
        }
      )
  }
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
    >

      <ToastContainer/>

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">CONTACT</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          I’d be happy to connect—feel free to reach out for opportunities, collaborations, or any questions.
        </p>
      </div>

      {/* Contact Form */}
      <div className='mt-8 w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700'>
        <h3 className='text-xl font-semibold text-white text-center'>
          Connect With Me
        </h3>
        <form ref={form} onSubmit={sendEmail} action="" className='mt-4 flex flex-col space-y-4'>

          <input 
          type="email" placeholder='Your Email' name='user_email' required 
          className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-e-purple-500'
          />
          <input 
          type="text" placeholder='Your Name' name='user_name' required 
          className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-e-purple-500'
          />
          <input 
          type="text" placeholder='Subject' name='subject' required 
          className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-e-purple-500'
          />
          <textarea name="message" placeholder='Message' rows={4}
          className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-e-purple-500'
          ></textarea>

          {/* Send Button */}
          <button type='submit'
          className='w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition'
          >
            Send
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
