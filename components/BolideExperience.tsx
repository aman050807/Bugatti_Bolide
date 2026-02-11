"use client";

import { carData } from "@/data/carData";
import { MotionValue, motion, useTransform } from "framer-motion";

interface BolideExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function BolideExperience({ scrollYProgress }: BolideExperienceProps) {
    // PHASE 1: HERO (0 - 0.33)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

    // PHASE 2: DESIGN (0.33 - 0.66)
    const designOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [50, 0, 0, -50]);

    // PHASE 3: ENGINE (0.66 - 1.0)
    const engineOpacity = useTransform(scrollYProgress, [0.65, 0.75, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

    return (
        <div className="pointer-events-none absolute inset-0 z-10 flex h-full w-full flex-col justify-center px-6 md:px-20">
            {/* HERO SECTION */}
            <motion.div style={{ opacity: heroOpacity, y: heroY }} className="absolute md:top-1/3 left-6 md:left-20 max-w-2xl">
                <h1 className="font-orbitron text-6xl md:text-8xl font-bold uppercase tracking-wider text-white">
                    {carData.name}
                </h1>
                <p className="mt-4 font-rajdhani text-2xl md:text-4xl text-bolide-gold">
                    {carData.price}
                </p>
                <button className="pointer-events-auto mt-8 border border-bolide-gold px-8 py-3 font-orbitron font-bold tracking-widest text-white transition-colors hover:bg-bolide-gold hover:text-black">
                    INQUIRE NOW
                </button>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div style={{ opacity: designOpacity, y: designY }} className="absolute md:top-1/3 right-6 md:right-20 max-w-xl text-right">
                <h2 className="mb-6 font-orbitron text-5xl font-bold uppercase text-white">
                    Aerodynamic Design
                </h2>
                <p className="font-rajdhani text-xl leading-relaxed text-gray-300">
                    {carData.description}
                </p>
                <div className="mt-8 flex justify-end gap-2">
                    <div className="h-1 w-12 bg-bolide-gold"></div>
                    <div className="h-1 w-4 bg-white/20"></div>
                    <div className="h-1 w-4 bg-white/20"></div>
                </div>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div style={{ opacity: engineOpacity, y: engineY }} className="absolute md:bottom-1/4 right-6 md:right-20 max-w-xl text-right">
                <h2 className="mb-6 font-orbitron text-5xl font-bold uppercase text-bolide-gold">
                    Power Unit
                </h2>
                <div className="space-y-6">
                    <div className="border-r-4 border-white/20 pr-6">
                        <h3 className="font-rajdhani text-lg uppercase tracking-widest text-gray-400">Engine</h3>
                        <p className="font-orbitron text-4xl font-bold text-white">{carData.engine}</p>
                    </div>
                    <div className="border-r-4 border-bolide-gold pr-6">
                        <h3 className="font-rajdhani text-lg uppercase tracking-widest text-gray-400">Max Power</h3>
                        <p className="font-orbitron text-4xl font-bold text-white">{carData.power}</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
