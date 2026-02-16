"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    title?: string;
    subtitle?: string;
    delay?: number;
}

export function GlassCard({
    children,
    className,
    onClick,
    title,
    subtitle,
    delay = 0,
}: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/10 cursor-pointer",
                className
            )}
        >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {(title || subtitle) && (
                <div className="mb-4">
                    {subtitle && (
                        <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                            {subtitle}
                        </p>
                    )}
                    {title && (
                        <h3 className="font-playfair text-2xl font-bold text-white">
                            {title}
                        </h3>
                    )}
                </div>
            )}

            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}
