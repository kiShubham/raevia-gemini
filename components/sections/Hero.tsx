"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero_background.png" // Placeholder, will be replaced by actual generation or file move
                    alt="Luxury Salon Background"
                    fill
                    className="object-cover opacity-60 dark:opacity-40"
                    priority
                    quality={100}
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-black/20" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-6">
                        Luxury Salon for Him, Her & All
                    </h2>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-charcoal dark:text-ivory leading-none mb-8">
                        Refined Beauty. <br />
                        <span className="italic font-light">Elevated Grooming.</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="flex flex-col md:flex-row gap-4 justify-center items-center"
                >
                    <Button variant="primary" size="lg" className="min-w-[200px]">
                        Book Appointment
                    </Button>
                    <Button variant="outline" size="lg" className="min-w-[200px] border-charcoal/50 dark:border-ivory/30 hover:bg-ivory hover:text-charcoal transition-all">
                        Explore Services
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-charcoal dark:text-ivory/50"
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
            </motion.div>
        </section>
    );
}
