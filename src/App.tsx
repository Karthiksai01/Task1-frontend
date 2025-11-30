import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Features from "./sections/Features";
import Articles from "./sections/Articles";
import Events from "./sections/Events";
import GrowCollection from "./sections/GrowCollection";
import Testimonials from "./sections/Testimonials";
import WhyJoinUs from "./sections/WhyJoinUs";
import BestOfBest from "./sections/BestOfBest";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Articles />
        <Events />
        <GrowCollection />
        <Testimonials />
        <WhyJoinUs />
        <BestOfBest />
        <Footer />
      </main>
    </>
  );
}
