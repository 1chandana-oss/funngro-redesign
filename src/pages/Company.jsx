import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import CompanyHero from "../components/CompanyHero";
import Services from "../components/Services";
import CompanyBenefits from "../components/CompanyBenefits";
import CompanyTimeline from "../components/CompanyTimeline";
import Pricing from "../components/Pricing";
import FeaturedOn from "../components/FeaturedOn";
import CTA from "../components/CTA";
import CompanyFAQ from "../components/CompanyFAQ";
function Company() {
  return (
    <>
      <Navbar />
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />

      <CompanyHero />
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />

      <FeaturedOn/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />

      <Services />
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />

      <CompanyBenefits />
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />

      <CompanyTimeline />
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />

      <Pricing />
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      
      <CompanyFAQ/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <CTA/>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-16" />
      <Footer />
    </>
  );
}

export default Company;