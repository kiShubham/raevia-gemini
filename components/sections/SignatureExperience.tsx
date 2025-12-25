"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Star, Coffee, Sparkles, ShieldCheck } from "lucide-react";

const features = [
    {
        icon: Star,
        title: "Expert Stylists",
        description: "Our team consists of award-winning professionals dedicated to perfection."
    },
    {
        icon: Coffee,
        title: "Premium Comfort",
        description: "Relax with our curated selection of beverages and plush seating."
    },
    {
        icon: Sparkles,
        title: "Luxury Products",
        description: "We use only the finest, eco-conscious products for your hair and skin."
    },
    {
        icon: ShieldCheck,
        title: "Private & Safe",
        description: "Enjoy a discreet, hygienic environment prioritized for your well-being."
    }
];

export function SignatureExperience() {
    return (
        <Section id="experience" className="bg-ivory dark:bg-[#121212]">
            <SectionHeading title="The Signature Experience" subtitle="Why Raevia" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="flex flex-col items-center text-center p-6 border border-transparent hover:border-gold/30 rounded-sm transition-all duration-500 hover:bg-white/50 dark:hover:bg-white/5"
                    >
                        <div className="mb-6 p-4 rounded-full bg-white dark:bg-white/5 text-gold shadow-sm">
                            <feature.icon size={32} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-serif text-charcoal dark:text-ivory mb-4">
                            {feature.title}
                        </h3>
                        <p className="text-charcoal/70 dark:text-ivory/70 leading-relaxed text-sm">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
