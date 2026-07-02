  import React from 'react'
  import Nav from './component/Nav'
  import { useEffect, useState } from "react";
import Resume from './pages/Resume';
import Projects from './pages/Projects';
import { Routes,Route } from 'react-router';
import Home from './pages/Home';
import MusicPlayer from './component/Musicplayer';
import CustomCursor from './component/CustomCursor'


  const App = () => {
      const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
      document.documentElement.classList.toggle(
        "dark",
        darkMode
      );
    }, [darkMode]);
    return (
      <div className="bg-[#fef7ec] text-black dark:bg-zinc-900 dark:text-white min-h-screen space-y-16 ransition-colors duration-900">
       <CustomCursor/>
        <Nav
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
         <MusicPlayer />
         <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path="/Resume" element={<Resume/>}/>
    <Route path="/Projects" element={<Projects/>}/>
  </Routes>
      </div>
    )
  }

  export default App