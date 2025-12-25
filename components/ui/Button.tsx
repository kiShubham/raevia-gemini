"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "luxury";
    size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", children, ...props }, ref) => {

        const variants = {
            primary: "bg-charcoal text-ivory hover:bg-charcoal-light",
            secondary: "bg-ivory text-charcoal hover:bg-ivory-dark",
            outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory",
            ghost: "text-charcoal hover:bg-black/5",
            luxury: "bg-gold text-white hover:bg-gold-light shadow-lg hover:shadow-xl",
        };

        const sizes = {
            sm: "h-9 px-4 text-xs tracking-wide",
            md: "h-11 px-8 text-sm tracking-wide",
            lg: "h-14 px-10 text-base tracking-wider",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className={cn(
                    "inline-flex items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-charcoal uppercase",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);
Button.displayName = "Button";

export { Button };
