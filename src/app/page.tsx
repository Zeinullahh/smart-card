import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import WhatItIs from "./sections/WhatItIs";
import Benefits from "./sections/Benefits";
import WhyChooseUs from "./sections/WhyChooseUs";
import Products from "./sections/Products";
import CardShowcase from "./sections/CardShowcase";
import MissionVision from "./sections/MissionVision";
import ClosingCta from "./sections/ClosingCta";
import Footer from "./sections/Footer";
import BackgroundVideo from "@/components/BackgroundVideo";

export default function Home() {
  return (
    <main>
      <BackgroundVideo />
      <Navbar />
      <Hero />
      <WhatItIs />
      <Benefits />
      <WhyChooseUs />
      <Products />
      <CardShowcase />
      <MissionVision />
      <ClosingCta />
      <Footer />
    </main>
  );
}
