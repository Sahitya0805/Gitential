"use client";

import { motion } from "framer-motion";
import { Terminal, Code2, GitBranch, Cpu, Database, Blocks, Hexagon, Component, Braces, Binary } from "lucide-react";

export function FloatingElements() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]" aria-hidden="true">
            {/* Green Floating Element 1 */}
            <motion.div
                animate={{
                    y: [0, -40, 0],
                    x: [0, 20, 0],
                    rotate: [0, 10, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-[15%] left-[10%] w-64 h-64 rounded-full bg-primary/60 dark:bg-primary/20 blur-[100px]"
            />

            {/* Emerald Floating Element 1 */}
            <motion.div
                animate={{
                    y: [0, 50, 0],
                    x: [0, -30, 0],
                    rotate: [0, -15, 0],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-[60%] right-[15%] w-80 h-80 rounded-full bg-accent/60 dark:bg-accent/20 blur-[120px]"
            />

            {/* Small Floating Mint */}
            <motion.div
                animate={{
                    y: [0, -60, 0],
                    x: [0, 40, 0],
                }}
                transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-[20%] left-[20%] w-32 h-32 rounded-full bg-primary/30 dark:bg-primary/10 blur-[60px]"
            />

            {/* Small Floating Lime */}
            <motion.div
                animate={{
                    y: [0, 30, 0],
                    x: [0, -50, 0],
                }}
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-[30%] right-[30%] w-48 h-48 rounded-full bg-accent/45 dark:bg-accent/15 blur-[80px]"
            />

            {/* Extra Flair 1 - Deep Green */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute top-[40%] left-[50%] w-96 h-96 rounded-full bg-primary/30 dark:bg-primary/5 blur-[150px]"
            />

            {/* Extra Flair 2 - Neon Mint */}
            <motion.div
                animate={{
                    x: [-20, 20, -20],
                    y: [-20, 20, -20],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-[10%] right-[40%] w-72 h-72 rounded-full bg-accent/30 dark:bg-accent/10 blur-[100px]"
            />

            {/* Extra Flair 3 - Deep Emerald */}
            <motion.div
                animate={{
                    y: [0, 100, 0],
                    x: [0, 50, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-[20%] left-[80%] w-56 h-56 rounded-full bg-primary/30 dark:bg-primary/10 blur-[90px]"
            />

            {/* Extra Flair 4 - Subtle Moss */}
            <motion.div
                animate={{
                    rotate: [0, 360],
                }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute bottom-[30%] left-[40%] w-96 h-96 rounded-full bg-accent/30 dark:bg-accent/5 blur-[120px]"
            />

            {/* Extra Flair 5 - Glowing Green */}
            <motion.div
                animate={{
                    scale: [0.8, 1.3, 0.8],
                    opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-[5%] right-[5%] w-60 h-60 rounded-full bg-primary/45 dark:bg-primary/15 blur-[110px]"
            />

            {/* Extra Flair 6 - Shimmering Emerald */}
            <motion.div
                animate={{
                    x: [0, -70, 0],
                    y: [0, 70, 0],
                    rotate: [0, 20, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-[5%] left-[5%] w-80 h-80 rounded-full bg-accent/30 dark:bg-accent/10 blur-[130px]"
            />

            {/* CRAZY TECH ELEMENTS */}
            
            <motion.div
                animate={{ y: [0, -100, 0], x: [0, 50, 0], rotate: [0, 360], opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-[20%] left-[15%] text-primary/90 dark:text-primary/30"
            >
                <Terminal className="w-16 h-16" />
            </motion.div>

            <motion.div
                animate={{ y: [0, 80, 0], x: [0, -60, 0], rotate: [0, -180, 0], opacity: [0.1, 0.5, 0.1] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-[40%] right-[20%] text-accent/90 dark:text-accent/30"
            >
                <Code2 className="w-24 h-24" />
            </motion.div>

            <motion.div
                animate={{ y: [0, -120, 0], x: [0, 80, 0], rotate: [0, 90, 0], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[20%] left-[30%] text-primary/60 dark:text-primary/20"
            >
                <GitBranch className="w-20 h-20" />
            </motion.div>

            <motion.div
                animate={{ scale: [1, 1.5, 1], rotate: [0, 180], opacity: [0.1, 0.6, 0.1] }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute top-[60%] left-[10%] text-accent/90 dark:text-accent/40"
            >
                <Cpu className="w-12 h-12" />
            </motion.div>

            <motion.div
                animate={{ y: [0, 100, 0], x: [0, -40, 0], rotate: [0, -360], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute top-[10%] right-[30%] text-primary/90 dark:text-primary/30"
            >
                <Database className="w-14 h-14" />
            </motion.div>

            <motion.div
                animate={{ y: [0, -60, 0], x: [0, 60, 0], rotate: [0, 270, 0], opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[30%] right-[10%] text-accent/60 dark:text-accent/20"
            >
                <Blocks className="w-28 h-28" />
            </motion.div>

            <motion.div
                animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 360], opacity: [0.05, 0.2, 0.05] }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-[50%] left-[50%] text-primary/40 dark:text-primary/10 -translate-x-1/2 -translate-y-1/2"
            >
                <Hexagon className="w-64 h-64" />
            </motion.div>

            <motion.div
                animate={{ y: [0, 150, 0], x: [0, -100, 0], rotate: [0, -90, 0], opacity: [0.1, 0.5, 0.1] }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute top-[15%] left-[80%] text-accent/90 dark:text-accent/30"
            >
                <Braces className="w-16 h-16" />
            </motion.div>

            <motion.div
                animate={{ y: [0, -80, 0], x: [0, 120, 0], rotate: [0, 180, 0], opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[10%] left-[60%] text-primary/60 dark:text-primary/20"
            >
                <Binary className="w-20 h-20" />
            </motion.div>
        </div>
    );
}
