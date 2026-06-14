import React from 'react'
import profilePic from "../assets/profile.jpg";
import { FaGithub,FaLinkedin } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div class="flex justify-self-center justify-center border-2 w-198 min-h-screen ">
    <section className="max-w-4xl mx-auto px-6 py-20">
      {/* Profile */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <img src={profilePic} alt="Shashank Singh" className="w-28 h-28 rounded-full object-cover" />

        <div>
          <h1 className="text-5xl font-bold"> Shashank Singh </h1>

          <p className="mt-2 text-xl text-zinc-600 dark:text-zinc-400">
            AI Engineer · Full Stack Developer · Builder
          </p>
        </div>
      </div>

      {/* Intro */}
      <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-700 dark:text-zinc-300">
        I build AI products, RAG systems, agentic workflows,
        full-stack web applications, and machine learning projects.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap gap-4">
       
        <Link to="/resume.pdf" className="px-5 py-3 border rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 social-icon1">
          Resume
        </Link>
        
        <Link
          to="/projects"
          className="px-5 py-3 rounded-lg bg-black text-white dark:bg-white dark:text-black social-icon1"
        >
          Explore Projects
        </Link>
      </div>

      {/* Socials */}
      <div className="flex gap-5 mt-8">
        <a href="https://github.com/Shashank7rc"
        target="_blank"
        rel="noopener noreferrer"
        >
          <FaGithub class="size-6 social-icon"/>
        </a>

        <a href="https://linkedin.com/in/shashanksinghdev"
        target="_blank"
        rel="noopener noreferrer"
        >
          <FaLinkedin class="size-6 social-icon" />
        </a>

        <a href="mailto:shashank.rajput2k17@email.com"
        target="_blank"
        rel="noopener noreferrer"
        >
          <IoIosMail class="size-6.5 social-icon "/>
        </a>
      </div>
    </section>
    </div>
  )
}

export default Home