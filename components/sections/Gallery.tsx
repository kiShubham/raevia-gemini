"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Placeholder images - in a real app, these would be real assets
const images = [
    { src: "/about_image.png", alt: "Salon Interior", className: "col-span-1 md:col-span-2 row-span-2 h-[400px]" },
    { src: "/hero_background.png", alt: "Hair Styling", className: "col-span-1 h-[200px]" },
    { src: "/about_image.png", alt: "Product Display", className: "col-span-1 h-[200px]" },
    { src: "/hero_background.png", alt: "Spa Treatment", className: "col-span-1 md:col-span-2 h-[200px]" },
];

export function Gallery() {
    return (
        <Section id="gallery" className="bg-white dark:bg-black">
            <SectionHeading title="Visual Ambience" subtitle="Gallery" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
                {images.map((img, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`relative overflow-hidden rounded-sm group ${img.className}`}
                    >
                        <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            quality={100}
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
