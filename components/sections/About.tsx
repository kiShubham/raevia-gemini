"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function About() {
    return (
        <Section id="about" className="bg-ivory dark:bg-[#121212]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">
                        Our Story
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal dark:text-ivory leading-tight mb-8">
                        Crafting Confidence Through Precision & Artistry.
                    </h2>
                    <p className="text-charcoal/80 dark:text-ivory/80 text-lg leading-relaxed mb-6">
                        At Raevia, we believe that beauty is personal. Our expert stylists and
                        therapists are dedicated to providing a bespoke experience that enhances
                        your natural features and fits your lifestyle.
                    </p>
                    <p className="text-charcoal/80 dark:text-ivory/80 text-lg leading-relaxed mb-8">
                        Whether it's a precision cut, a rejuvenating facial, or a relaxing spa
                        treatment, we invite you to step into a world of calm luxury and elevate
                        your grooming routine.
                    </p>
                    <Button variant="outline">Read Our Philosophy</Button>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative h-[600px] w-full rounded-sm overflow-hidden shadow-2xl"
                >
                    <Image
                        src="/about_image.png" // Placeholder
                        alt="Interior of Raevia Salon"
                        fill
                        className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        quality={100}
                    />
                </motion.div>
            </div>
        </Section>
    );
}
