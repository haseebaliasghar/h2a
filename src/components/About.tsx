'use client';

import { useTheme } from '@/context/ThemeContext';
import { motion } from 'framer-motion';

export default function About() {
    const { isTerminal } = useTheme();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    if (isTerminal) {
        return (
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="max-w-4xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    <motion.div variants={itemVariants} className="mb-6">
                        <span className="text-[#0ea5e9] font-mono text-lg">{'>'} cat</span>
                        <span className="text-white font-mono text-lg"> ~/</span>
                        <span className="text-[#00ff41] font-mono text-lg">SYNOPSIS.md</span>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="border border-[#30363d] bg-[#161b22] p-4 sm:p-6 font-mono text-sm"
                    >
                        <div className="flex items-center justify-between text-[#8b949e] mb-4">
                            <span>{'// '} SYNOPSIS - Last updated: 2024</span>
                            <span className="text-[#27ca40]">✓ VERIFIED</span>
                        </div>

                        <div className="space-y-4 text-[#00ff41]">
                            <motion.p
                                variants={itemVariants}
                                className="leading-relaxed"
                            >
                                <span className="text-[#8b949e]">{'> '}</span>
                                I am a Cybersecurity student bridging the gap between{' '}
                                <span className="text-[#ffd700]">academic theory</span> and{' '}
                                <span className="text-[#ffd700]">operational reality</span>.
                            </motion.p>

                            <motion.p
                                variants={itemVariants}
                                className="leading-relaxed"
                            >
                                <span className="text-[#8b949e]">{'> '}</span>
                                My foundation wasn&apos;t built in a classroom alone—it started in a{' '}
                                <span className="text-[#0ea5e9]">Cyber Cafe (RDX)</span>, managing live networks,
                                troubleshooting hardware, and keeping users online for{' '}
                                <span className="text-[#ffd700]">6 years</span>.
                            </motion.p>

                            <motion.p
                                variants={itemVariants}
                                className="leading-relaxed"
                            >
                                <span className="text-[#8b949e]">{'> '}</span>
                                I learned how systems <span className="text-red-400">break</span>{' '}
                                before I learned how to <span className="text-[#27ca40]">secure them</span>.
                            </motion.p>

                            <motion.p
                                variants={itemVariants}
                                className="leading-relaxed"
                            >
                                <span className="text-[#8b949e]">{'> '}</span>
                                Now, equipped with a{' '}
                                <span className="text-[#ffd700]">CEH</span> and academic training in{' '}
                                <span className="text-[#0ea5e9]">Malware Analysis</span> &{' '}
                                <span className="text-[#0ea5e9]">SOC Operations</span>, I am ready to defend
                                enterprise infrastructure.
                            </motion.p>
                        </div>

                        <motion.div
                            variants={itemVariants}
                            className="mt-6 pt-4 border-t border-[#30363d]"
                        >
                            <div className="flex flex-wrap gap-4 text-xs">
                                <span className="text-[#8b949e]">
                                    <span className="text-[#27ca40]">●</span> Status: Active
                                </span>
                                <span className="text-[#8b949e]">
                                    <span className="text-[#ffd700]">●</span> Certification: CEH
                                </span>
                                <span className="text-[#8b949e]">
                                    <span className="text-[#0ea5e9]">●</span> Focus: Security Ops
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </section>
        );
    }

    // Recruiter Mode
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <motion.div
                className="max-w-4xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
            >
                <motion.div variants={itemVariants} className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">About Me</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    <motion.div
                        variants={itemVariants}
                        className="md:col-span-2 bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 sm:p-8"
                    >
                        <p className="text-lg text-slate-700 leading-relaxed mb-4">
                            I am a <strong className="text-blue-600">Cybersecurity student</strong> bridging
                            the gap between academic theory and operational reality.
                        </p>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            My foundation wasn&apos;t built in a classroom alone—it started in a{' '}
                            <strong>Cyber Cafe</strong>, managing live networks, troubleshooting hardware,
                            and keeping users online for <strong className="text-blue-600">6 years</strong>.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            I learned how systems break before I learned how to secure them. Now, equipped
                            with a <strong className="text-green-600">CEH certification</strong> and academic
                            training in <strong>Malware Analysis</strong> & <strong>SOC Operations</strong>,
                            I am ready to defend enterprise infrastructure.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="space-y-4"
                    >
                        <div className="bg-white rounded-xl p-4 shadow-md border border-slate-100">
                            <div className="text-3xl mb-2">🎓</div>
                            <h3 className="font-bold text-slate-900">Education</h3>
                            <p className="text-slate-600 text-sm">BS Cybersecurity</p>
                            <p className="text-slate-400 text-xs">2023 - Present</p>
                        </div>

                        <div className="bg-white rounded-xl p-4 shadow-md border border-slate-100">
                            <div className="text-3xl mb-2">💼</div>
                            <h3 className="font-bold text-slate-900">Experience</h3>
                            <p className="text-slate-600 text-sm">6+ Years in IT/Networking</p>
                            <p className="text-slate-400 text-xs">Field-tested skills</p>
                        </div>

                        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-4 text-white">
                            <div className="text-3xl mb-2">🛡️</div>
                            <h3 className="font-bold">CEH Certified</h3>
                            <p className="text-green-100 text-sm">EC-Council 2024</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
