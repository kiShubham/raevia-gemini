"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const categories = ["For Her", "For Him", "Unisex"];

const servicesData = {
    "For Her": [
        { name: "Precision Cut & Style", price: "$120+" },
        { name: "Balayage & Color", price: "$250+" },
        { name: "Keratin Treatment", price: "$300+" },
        { name: "Bridal Styling", price: "Consultation" },
        { name: "Rejuvenating Facial", price: "$150" },
        { name: "Manicure & Pedicure", price: "$90" },
    ],
    "For Him": [
        { name: "Signature Haircut", price: "$80" },
        { name: "Beard Sculpting", price: "$50" },
        { name: "Grey Blending", price: "$70" },
        { name: "Executive Facial", price: "$130" },
        { name: "Scalp Treatment", price: "$60" },
        { name: "Hand & Foot Grooming", price: "$70" },
    ],
    "Unisex": [
        { name: "Deep Tissue Massage", price: "$140" },
        { name: "Aromatherapy", price: "$130" },
        { name: "Head Spa Experience", price: "$100" },
        { name: "Full Body Scrub", price: "$160" },
        { name: "Wellness Consultation", price: "Complimentary" },
        { name: "Detox Wrap", price: "$180" },
    ],
};

export function Services() {
    const [activeCategory, setActiveCategory] = useState("For Her");

    return (
        <Section id="services" className="bg-white dark:bg-black">
            <SectionHeading
                title="Curated Services"
                subtitle="Menu"
            />

            {/* Category Toggles */}
            <div className="flex justify-center mb-16 space-x-8 md:space-x-12">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={cn(
                            "text-lg uppercase tracking-widest pb-2 transition-all duration-300 border-b-2",
                            activeCategory === category
                                ? "text-charcoal dark:text-ivory border-gold"
                                : "text-stone border-transparent hover:text-charcoal dark:hover:text-ivory"
                        )}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Service Grid */}
            <div className="max-w-4xl mx-auto min-h-[400px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
                    >
                        {servicesData[activeCategory as keyof typeof servicesData].map((service, index) => (
                            <div key={index} className="flex justify-between items-baseline border-b border-charcoal/10 dark:border-ivory/10 pb-4 group">
                                <span className="text-xl font-serif text-charcoal dark:text-ivory group-hover:pl-2 transition-all duration-300">
                                    {service.name}
                                </span>
                                <span className="text-sm font-medium text-gold font-sans">
                                    {service.price}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </Section>
    );
}
