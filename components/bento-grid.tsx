"use client";

import { GlassCard } from "./glass-card";
import { Github, Code2, Mail, Terminal, User, FileText, ExternalLink } from "lucide-react";
import Link from "next/link";

export function BentoGrid() {
    const handleOpenModal = (section: string) => {
        // Placeholder for modal logic
        console.log("Open modal:", section);
    };

    return (
        <div className="grid w-full max-w-6xl grid-cols-1 gap-4 p-4 md:grid-cols-4 md:grid-rows-3 md:gap-6 lg:h-[80vh]">
            {/* Hero Section - Spans 2x2 */}
            <GlassCard
                className="md:col-span-2 md:row-span-2 justify-end"
                delay={0.1}
                onClick={() => handleOpenModal("about")}
            >
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?q=80&w=2532&auto=format&fit=crop')] bg-cover bg-center opacity-20 transition-opacity duration-500 group-hover:opacity-30 mix-blend-overlay" />
                <div className="relative z-10">
                    {/* Placeholder for 3D Avatar */}
                    <div className="mb-4 h-24 w-24 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/20 md:h-32 md:w-32 animate-pulse" />
                    <h1 className="font-playfair text-4xl font-bold text-white md:text-6xl">
                        Kush
                    </h1>
                    <p className="mt-2 text-lg text-neutral-300">
                        Full Stack Developer &<br />
                        Creative Coder
                    </p>
                </div>
            </GlassCard>

            {/* Projects - Spans 1x2 */}
            <GlassCard
                className="md:col-span-1 md:row-span-2"
                title="Projects"
                subtitle="Selected Work"
                delay={0.2}
                onClick={() => handleOpenModal("projects")}
            >
                <div className="flex flex-col gap-3 mt-2">
                    <div className="h-2 w-full rounded-full bg-white/10" />
                    <div className="h-2 w-3/4 rounded-full bg-white/10" />
                    <div className="mt-auto flex justify-end">
                        <Terminal className="text-white/50 group-hover:text-emerald-400 transition-colors" size={32} />
                    </div>
                </div>
            </GlassCard>

            {/* Social: GitHub */}
            <GlassCard
                className="md:col-span-1 md:row-span-1"
                delay={0.3}
            >
                <Link href="https://github.com/Kushack07" target="_blank" className="flex h-full flex-col justify-between">
                    <Github className="text-white group-hover:scale-110 transition-transform" size={40} />
                    <div>
                        <p className="text-xs text-neutral-400">Codebase</p>
                        <p className="text-xl font-bold text-white">GitHub</p>
                    </div>
                </Link>
            </GlassCard>

            {/* Social: LeetCode */}
            <GlassCard
                className="md:col-span-1 md:row-span-1"
                delay={0.35}
            >
                <Link href="https://leetcode.com/u/8vjJRoTSBn/" target="_blank" className="flex h-full flex-col justify-between">
                    <Code2 className="text-yellow-500 group-hover:scale-110 transition-transform" size={40} />
                    <div>
                        <p className="text-xs text-neutral-400">Problem Solving</p>
                        <p className="text-xl font-bold text-white">LeetCode</p>
                    </div>
                </Link>
            </GlassCard>

            {/* About / Stack */}
            <GlassCard
                className="md:col-span-2 md:row-span-1"
                title="Tech Stack"
                subtitle="Expertise"
                delay={0.4}
                onClick={() => handleOpenModal("stack")}
            >
                <div className="flex gap-4 text-3xl text-neutral-400 mt-2">
                    {/* Tech Icons placeholder - could be SVGs or Lucide */}
                    <FileText />
                    <Terminal />
                    <User />
                </div>
            </GlassCard>

            {/* Contact */}
            <GlassCard
                className="md:col-span-2 md:row-span-1 bg-gradient-to-r from-emerald-900/20 to-black/20"
                title="Get in touch"
                subtitle="Contact"
                delay={0.5}
                onClick={() => handleOpenModal("contact")}
            >
                <div className="absolute right-6 bottom-6">
                    <Mail className="text-emerald-400 group-hover:rotate-12 transition-transform" size={48} />
                </div>
            </GlassCard>

        </div>
    );
}
