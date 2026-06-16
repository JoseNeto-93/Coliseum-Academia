/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Differentials from "./components/Differentials";
import Plans from "./components/Plans";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import LocationAndHours from "./components/LocationAndHours";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-zinc-950 font-sans text-white min-h-screen selection:bg-amber-400 selection:text-black">
      {/* Premium Header/Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Interactive Progressive counters overlaying hero */}
      <Stats />

      {/* Story / About Us Section */}
      <About />

      {/* Key Diferentials grid */}
      <Differentials />

      {/* Pricing / Memberships Section */}
      <Plans />

      {/* Photo gallery with tags filter + lightbox */}
      <Gallery />

      {/* Animated Testimonials review grid & averages */}
      <Testimonials />

      {/* Detailed hours listing & Dark-themed embedded maps */}
      <LocationAndHours />

      {/* FAQ Accordion widget */}
      <FAQ />

      {/* Strong Closing conversion CTA */}
      <CTA />

      {/* Footer detailing addresses, links & signatures */}
      <Footer />
    </div>
  );
}

