"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#experience", label: "Experience" },
    { href: "#gallery", label: "Gallery" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    scrolled
                        ? "bg-white/80 dark:bg-black/80 backdrop-blur-md py-4 shadow-sm"
                        : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <Link href="/" className="z-50">
                        <h1 className={cn("text-2xl md:text-3xl font-serif font-semibold tracking-tight transition-colors",
                            scrolled || mobileMenuOpen ? "text-charcoal dark:text-ivory" : "text-charcoal dark:text-ivory"
                        )}>
                            RAEVIA
                        </h1>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium uppercase tracking-wide text-charcoal/80 dark:text-ivory/80 hover:text-gold transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Button variant="outline" size="sm" className="ml-4">
                            Book Appointment
                        </Button>
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden z-50 p-2 text-charcoal dark:text-ivory"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-white dark:bg-black flex flex-col items-center justify-center space-y-8 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-2xl font-serif text-charcoal dark:text-ivory hover:text-gold transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Button variant="luxury" size="lg" onClick={() => setMobileMenuOpen(false)}>
                            Book Appointment
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
