import React, { useEffect, useState } from "react";
import Navbar from "components/Navbar/Navbar";
import Hero from "components/Hero/Hero";
import Featured from "components/Featured/Featured";
import Experience from "components/Experience/Experience";
import Projects from "components/Projects/Projects";
import InProgress from "components/InProgress/InProgress";
import Toolbox from "components/Toolbox/Toolbox";
import Contact from "components/Contact/Contact";
import Footer from "components/Footer/Footer";

export default function App() {
  const [dark, setDark] = useState(
    () => typeof window !== "undefined" && localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <>
      <Navbar dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <main id="top">
        <Hero />
        <Featured />
        <Experience />
        <Projects />
        <InProgress />
        <Toolbox />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
