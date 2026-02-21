"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Key, Loader2, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TokenSetupModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export function TokenSetupModal({ isOpen, onClose, onSuccess }: TokenSetupModalProps) {
    const [token, setToken] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleActivate() {
        if (!token.trim()) return;

        setIsLoading(true);
        setError(null);

        try {
            const res = await fetch("/api/github/setup-token", {
                method: "POST",
                body: JSON.stringify({ token: token.trim() }),
                headers: { "Content-Type": "application/json" },
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to activate Infinity Mode");
            }

            onSuccess();
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md bg-card border border-border rounded-3xl p-8 shadow-2xl overflow-hidden group"
                    >
                        {/* Background Flair */}
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-1000" />

                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary transition-colors"
                        >
                            <X className="w-5 h-5 text-muted-foreground" />
                        </button>

                        <div className="flex flex-col items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center glow-border">
                                <ShieldCheck className="w-8 h-8 text-primary" />
                            </div>

                            <div className="text-center">
                                <h2 className="text-2xl font-bold text-foreground">Activate <span className="text-primary italic underline decoration-accent decoration-2 underline-offset-4 uppercase tracking-tighter">Infinity Mode</span></h2>
                                <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">
                                    Unlock 5,000 requests/hour by providing a GitHub Personal Access Token.
                                </p>
                            </div>

                            <div className="w-full space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                                        <Key className="w-3 h-3" />
                                        Personal Access Token
                                    </label>
                                    <input
                                        type="password"
                                        value={token}
                                        onChange={(e) => setToken(e.target.value)}
                                        placeholder="ghp_xxxxxxxxxxxx"
                                        className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-primary/50 outline-none transition-all text-sm font-mono"
                                    />
                                    <p className="text-[10px] text-muted-foreground italic">
                                        No scopes needed. We never store this token in a database.
                                    </p>
                                </div>

                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium"
                                    >
                                        {error}
                                    </motion.div>
                                )}

                                <Button
                                    onClick={handleActivate}
                                    disabled={isLoading || !token.trim()}
                                    className="w-full py-6 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-widest italic shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95 group"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        "Initialize Infinity"
                                    )}
                                </Button>

                                <p className="text-center text-[10px] text-muted-foreground uppercase tracking-wider opacity-60">
                                    Requires server restart to apply
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
