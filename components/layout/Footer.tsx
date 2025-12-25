import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-charcoal text-ivory/80 py-16 px-6 border-t border-white/10">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <h2 className="text-3xl font-serif text-ivory mb-6">RAEVIA</h2>
                    <p className="text-sm font-light leading-relaxed max-w-xs">
                        Refined beauty and elevated grooming for the modern individual.
                        Experience calm, minimalist luxury.
                    </p>
                </div>

                <div>
                    <h3 className="text-gold text-sm uppercase tracking-wider mb-6">Explore</h3>
                    <ul className="space-y-4 text-sm">
                        <li><Link href="#about" className="hover:text-gold transition-colors">About Us</Link></li>
                        <li><Link href="#services" className="hover:text-gold transition-colors">Services</Link></li>
                        <li><Link href="#experience" className="hover:text-gold transition-colors">Experience</Link></li>
                        <li><Link href="#gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-gold text-sm uppercase tracking-wider mb-6">Visit Us</h3>
                    <address className="not-italic text-sm space-y-2">
                        <p>123 Luxury Avenue</p>
                        <p>Beverly Hills, CA 90210</p>
                        <p className="mt-4"><a href="tel:+15550000000" className="hover:text-gold">+1 (555) 000-0000</a></p>
                        <p><a href="mailto:concierge@raevia.com" className="hover:text-gold">concierge@raevia.com</a></p>
                    </address>
                </div>

                <div>
                    <h3 className="text-gold text-sm uppercase tracking-wider mb-6">Follow</h3>
                    <div className="flex gap-4">
                        <Link href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></Link>
                        <Link href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></Link>
                        <Link href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></Link>
                    </div>
                </div>
            </div>

            <div className="container mx-auto mt-16 pt-8 border-t border-white/5 text-xs text-center md:text-left text-ivory/40 flex flex-col md:flex-row justify-between items-center gap-4">
                <p>&copy; {new Date().getFullYear()} Raevia Salon. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-ivory">Privacy Policy</Link>
                    <Link href="#" className="hover:text-ivory">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
