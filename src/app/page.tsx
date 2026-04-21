import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoBanner from "@/components/VideoBanner";
import About from "@/components/About";
import Team from "@/components/Team";
import Specs from "@/components/Specs";
import Architecture from "@/components/Architecture";
import Timeline from "@/components/Timeline";
import CompDay from "@/components/CompDay";
import Results from "@/components/Results";
import Gallery from "@/components/Gallery";
import Museum from "@/components/Museum";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VideoBanner />
        <About />
        <Team />
        <Specs />
        <Architecture />
        <Timeline />
        <CompDay />
        <Results />
        <Gallery />
        <Museum />
      </main>
      <Footer />
    </>
  );
}
