"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Booking() {
    return (
        <Section id="booking" className="bg-ivory dark:bg-[#0a0a0a] relative overflow-hidden">
            {/* Decorative circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 text-center max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-6xl font-serif text-charcoal dark:text-ivory mb-6">
                        Reserve Your Experience
                    </h2>
                    <p className="text-charcoal/70 dark:text-ivory/70 text-lg mb-10">
                        Secure your appointment with our master stylists and therapists.
                        Availability is limited.
                    </p>

                    <form className="flex flex-col md:flex-row gap-4 mb-8" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email for exclusive offers"
                            className="flex-1 px-6 py-4 bg-white dark:bg-white/5 border border-charcoal/10 dark:border-white/10 rounded-sm focus:outline-none focus:border-gold transition-colors"
                        />
                        <Button variant="primary" size="lg">
                            Book Now
                        </Button>
                    </form>

                    <p className="text-xs text-stone uppercase tracking-widest">
                        Or call us at +1 (555) 000-0000
                    </p>
                </motion.div>
            </div>
        </Section>
    );
}
