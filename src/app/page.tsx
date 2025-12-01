import Image from "next/image";
import Navbar from "./components/navbar/navbar";
import HomeSection from "./sections/home";
import Projects from "./sections/projects";
import Contact from "./sections/contact";

export default function Home() {
  return (
   <div>
    <Navbar />
    <HomeSection />
    <Projects />
    <Contact />
   </div>
  );
}
