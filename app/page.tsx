"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import BolideScrollCanvas from "@/components/BolideScrollCanvas";
import BolideExperience from "@/components/BolideExperience";
import SpecsGrid from "@/components/SpecsGrid";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-bolide-black min-h-screen">
      <Navbar />

      {/* Scroll Container */}
      <section ref={containerRef} className="relative h-[500vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <BolideScrollCanvas scrollYProgress={scrollYProgress} />
          <BolideExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Content Below Scroll */}
      <div className="relative z-20 bg-bolide-black">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
