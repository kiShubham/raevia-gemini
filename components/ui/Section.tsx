import { cn } from "@/lib/utils";
import * as React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    className?: string;
    children: React.ReactNode;
    id?: string;
}

export function Section({ className, children, id, ...props }: SectionProps) {
    return (
        <section id={id} className={cn("py-20 md:py-32 px-6", className)} {...props}>
            <div className="container mx-auto relative z-10">
                {children}
            </div>
        </section>
    );
}
