import React from 'react'
import profilePic from "../assets/profile.jpg";
import { FaGithub,FaLinkedin } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { Link } from "react-router-dom";

const Home = () => {

  const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "LangChain",
  "LangGraph",
  "Git",
  "GitHub Actions",
];

  return (
    <div className="border-0 w-full min-h-screen ">
      
    <section className="flex justify-center max-w-full mx-auto px-6 py-10">
      {/* Profile */}
      <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <img src={profilePic} alt="Shashank Singh" className="w-35 h-35 rounded-full object-cover" />

        <div>
          <h1 className="text-5xl font-bold"> Shashank Singh </h1>

          <p className="mt-2 text-xl text-zinc-600 dark:text-zinc-400">
            AI Engineer · Full Stack Developer · Builder
          </p>
        </div>
      </div>

      {/* Intro */}
      <p className="mt-8 max-w-2xl text-4xl leading-8 text-zinc-700 dark:text-zinc-300">
        I build AI products, RAG systems, agentic workflows,
        full-stack web applications, and machine learning projects.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap gap-4 text-2xl">
       
        <Link to="/Resume" className="px-5 py-3 border rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 social-icon1">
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
          <FaGithub class="size-10 social-icon"/>
        </a>

        <a href="https://linkedin.com/in/shashanksinghdev"
        target="_blank"
        rel="noopener noreferrer"
        >
          <FaLinkedin className="size-10 social-icon" />
        </a>

        <a href="mailto:shashank.rajput2k17@email.com"
        target="_blank"
        rel="noopener noreferrer"
        >
          <IoIosMail className="size-11 social-icon "/>
        </a>
      </div>
      </div>
      </section>
      {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-[20px] text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <div className="flex animate-marquee">
              {[...skills, ...skills,...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
    
    </div>
  )
}

export default Home