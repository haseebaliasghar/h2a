'use client';

import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { ReactNode, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BootSequence from './BootSequence';
import ParticleNetwork from './ParticleNetwork';
import CursorEffects from './CursorEffects';

function ThemeWrapper({ children }: { children: ReactNode }) {
    const { isTerminal } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [showBoot, setShowBoot] = useState(true);
    const [bootComplete, setBootComplete] = useState(false);

    // Prevent hydration mismatch
    useEffect(() => {
        setMounted(true);
        // Check if boot was already seen this session
        if (sessionStorage.getItem('boot-sequence-seen')) {
            setShowBoot(false);
            setBootComplete(true);
        }
    }, []);

    const handleBootComplete = () => {
        setShowBoot(false);
        setTimeout(() => setBootComplete(true), 500);
    };

    if (!mounted) {
        return (
            <div className="min-h-screen bg-[#0d1117]">
                {/* Loading skeleton */}
                <div className="animate-pulse p-8">
                    <div className="h-4 skeleton w-1/4 mb-4"></div>
                    <div className="h-8 skeleton w-1/2 mb-8"></div>
                    <div className="h-64 skeleton w-full"></div>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* Boot Sequence */}
            <AnimatePresence>
                {showBoot && isTerminal && (
                    <BootSequence onComplete={handleBootComplete} />
                )}
            </AnimatePresence>

            {/* Main Content (with fade in after boot) */}
            <motion.div
                className={`min-h-screen ${isTerminal ? 'terminal-mode' : 'recruiter-mode'
                    }`}
                initial={{ opacity: showBoot ? 0 : 1 }}
                animate={{
                    opacity: bootComplete || !isTerminal ? 1 : 0,
                    backgroundColor: isTerminal ? '#0d1117' : '#f8fafc',
                }}
                transition={{ duration: 0.5 }}
            >
                {/* Background Effects - Terminal Mode */}
                {isTerminal && bootComplete && (
                    <>
                        <ParticleNetwork color="#00ff41" particleCount={40} opacity={0.15} />
                        <CursorEffects />
                    </>
                )}

                {/* Background Effects - Recruiter Mode */}
                {!isTerminal && (
                    <ParticleNetwork color="#3b82f6" particleCount={25} opacity={0.08} />
                )}

                {/* CRT screen effect overlay for terminal mode */}
                {isTerminal && bootComplete && (
                    <div className="crt-overlay pointer-events-none fixed inset-0 z-50" />
                )}

                {/* Scanlines effect */}
                {isTerminal && bootComplete && (
                    <div className="scanlines pointer-events-none fixed inset-0 z-40" />
                )}

                {children}
            </motion.div>
        </>
    );
}

export default function ClientLayout({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider>
            <ThemeWrapper>{children}</ThemeWrapper>
        </ThemeProvider>
    );
}
