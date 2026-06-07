import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Footer from "../components/Footer";
import Skills from "../components/Skills";
import Opportunities from "../components/Opportunities";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Features from "../components/Features";
import FeaturedOn from "../components/FeaturedOn";
import HowItWorks from "../components/HowItWorks";
// import { Helmet } from "react-helmet";
function Teen() {
  return (
    <>
      <Navbar />
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <Hero/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <FeaturedOn/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <HowItWorks/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <Stats />
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <Skills/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <Opportunities/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <Features/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <Testimonials/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <FAQ/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
       <Footer />
      </>
  );
}

export default Teen;