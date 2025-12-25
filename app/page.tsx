import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { SignatureExperience } from "@/components/sections/SignatureExperience";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Booking } from "@/components/sections/Booking";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-gold selection:text-charcoal">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <SignatureExperience />
      <Gallery />
      <Testimonials />
      <Booking />
      <Footer />
    </main>
  );
}
