import React from "react";
import Index from "./Components/Index";
import NavBar from "./Components/NavBar";
import Footer from "./Components/Footer";
import Slider from "./Components/slider";
import IndexTwo from "./Components/IndexTwo";
import Faq from "./Components/Faq"; 
import Testimonial from "./Components/Testimonial";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import LocomotiveScroll from 'locomotive-scroll';

gsap.registerPlugin(ScrollTrigger);

function App() {

  const locomotiveScroll = new LocomotiveScroll();
  
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
  <>
      <NavBar/>
      <Index className="index-section"/>
      <Slider/>
      <IndexTwo />
      <Faq/>
      <Testimonial/>
      <Footer/>
      
  </>  
  );
}

export default App
