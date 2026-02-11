"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 transition-all duration-300",
                isScrolled ? "bg-bolide-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="flex items-center gap-4">
                <h1 className="font-orbitron text-2xl font-bold tracking-widest text-white">
                    BUGATTI <span className="text-bolide-gold">BOLIDE</span>
                </h1>
            </div>

            <button className="group relative overflow-hidden rounded-sm border border-bolide-gold px-8 py-2 font-orbitron text-sm font-bold tracking-widest text-white transition-all hover:bg-bolide-gold hover:text-black">
                <span className="relative z-10">INQUIRE</span>
            </button>
        </motion.nav>
    );
}
