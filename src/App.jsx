import { useState } from "react";
import SEO from "./components/SEO.jsx";

import LoadingScreen from "./components/LoadinScreen.jsx";
import Navbar from "./components/Navbar.jsx";
import MobileMenu from "./components/MobileMenu.jsx";
import Home from "./components/sections/Home.jsx";
import About from "./components/sections/About.jsx";
import Project from "./components/sections/Project.jsx";
import Contact from "./components/sections/Contact.jsx";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <SEO 
        title="Sulistio - Frontend Developer Portfolio | React, JavaScript Expert Indonesia"
        description="Sulistio - Frontend Developer Indonesia spesialis React, JavaScript, dan teknologi web modern. Jelajahi proyek, keterampilan, dan informasi kontak saya."
        keywords="Sulistio, frontend developer indonesia, web developer, React developer, JavaScript, portfolio, web development, UI development, developer jakarta, frontend expert"
        url="https://sulis-portfolio.vercel.app/"
      />
      {!isLoading && <LoadingScreen onComplete={() => setIsLoading(true)} />}
      <div
        className={`min-h-screen transition-opacity duration-700 ${
          isLoading ? "opacity-100" : "opacity-0"
        } bg-black text-gray-100`}
      >
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <Home />
        <About />
        <Project />
        <Contact />
      </div>
    </>
  );
}

export default App;
