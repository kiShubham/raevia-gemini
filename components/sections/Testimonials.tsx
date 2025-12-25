"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Quote } from "lucide-react";

const testimonials = [
    {
        text: "Raevia isn't just a salon, it's a sanctuary. The attention to detail is unmatched.",
        author: "Sophia L.",
        role: "Regular Client"
    },
    {
        text: "Finally, a place that understands men's grooming without the typical barbershop clutter. Truly premium.",
        author: "James M.",
        role: "Executive"
    },
    {
        text: "The stylists here are artists. I've never felt more confident in my look.",
        author: "Elena R.",
        role: "Model"
    }
];

export function Testimonials() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <Section className="bg-charcoal text-ivory text-center py-32">
            <div className="max-w-3xl mx-auto">
                <Quote className="mx-auto text-gold mb-8 opacity-50" size={48} />

                <div className="h-[200px] flex items-center justify-center relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 flex flex-col items-center justify-center"
                        >
                            <p className="text-2xl md:text-3xl font-serif leading-relaxed mb-8 italic">
                                "{testimonials[index].text}"
                            </p>
                            <div>
                                <h4 className="text-gold uppercase tracking-widest text-sm font-semibold">
                                    {testimonials[index].author}
                                </h4>
                                <span className="text-white/40 text-xs uppercase tracking-wider">
                                    {testimonials[index].role}
                                </span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex justify-center gap-2 mt-8">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? "bg-gold w-8" : "bg-white/20 hover:bg-white/40"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </Section>
    );
}
