'use client'
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import Tools from "@/components/Tools";
// import AboutMe from "@/components/AboutMe";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";


export default function Home() {
  return (
    <>
    <Navbar/>
    <Header/>
    {/* <AboutMe/> */}
    <Tools/>
    <Projects/>
    <Contact/>
    

    </>
  );
}
