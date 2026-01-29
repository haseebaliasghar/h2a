'use client';

import { useTheme } from '@/context/ThemeContext';
import { motion } from 'framer-motion';
import { Folder, ExternalLink, Code, Shield, Network } from 'lucide-react';
import { useState } from 'react';

const projects = [
    {
        id: 1,
        terminalName: 'case_file_001',
        terminalTitle: 'Artifact_Analysis_01',
        terminalDesc: 'Static & Dynamic analysis of malware using Ghidra/IDA. Focus on execution flow and IOCs.',
        terminalCommands: ['ghidra', 'ida64', 'x64dbg', 'pefile'],

        title: 'Malware Analysis & Reverse Engineering',
        description: 'Completed structured academic training focused on malware analysis theory. Utilized Ghidra, Radare2, and GDB for behavioral analysis of malicious executables.',
        tags: ['Ghidra', 'IDA', 'Static Analysis', 'Dynamic Analysis'],
        icon: Shield,
        color: 'from-red-500 to-orange-500',
    },
    {
        id: 2,
        terminalName: 'case_file_002',
        terminalTitle: 'Security_Lab_Setup',
        terminalDesc: 'Built personal Kali Linux environment for penetration testing & ethical hacking methodologies.',
        terminalCommands: ['nmap', 'metasploit', 'burpsuite', 'wireshark'],

        title: 'Kali Linux Security Lab',
        description: 'Built and maintained a personal Kali Linux environment to explore penetration testing tools and ethical hacking methodologies.',
        tags: ['Kali Linux', 'Nmap', 'Metasploit', 'Burp Suite'],
        icon: Code,
        color: 'from-purple-500 to-pink-500',
    },
    {
        id: 3,
        terminalName: 'case_file_003',
        terminalTitle: 'Network_Defense_Sim',
        terminalDesc: 'Simulated enterprise network defense scenarios. Configured firewalls, VLANs, and IDS rules.',
        terminalCommands: ['iptables', 'snort', 'pfsense', 'vlan-config'],

        title: 'Network Defense Simulation',
        description: 'Created simulated enterprise network scenarios to practice firewall configuration, VLAN segmentation, and intrusion detection system rules.',
        tags: ['Firewalls', 'VLANs', 'IDS', 'Network Security'],
        icon: Network,
        color: 'from-blue-500 to-cyan-500',
    },
];

export default function Projects() {
    const { isTerminal } = useTheme();
    const [expandedProject, setExpandedProject] = useState<number | null>(null);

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
                        <span className="text-[#0ea5e9] font-mono text-lg">{'>'} ls -la</span>
                        <span className="text-white font-mono text-lg"> ~/case_files/</span>
                    </motion.div>

                    <div className="border border-[#30363d] bg-[#161b22] p-4 sm:p-6 font-mono text-sm">
                        <div className="text-[#8b949e] mb-4 flex justify-between">
                            <span>total {projects.length} | drwxr-xr-x 0xH2A</span>
                            <span className="text-[#00ff41]">🔒 CLASSIFIED</span>
                        </div>

                        <div className="space-y-4">
                            {projects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    variants={itemVariants}
                                    className={`border transition-all cursor-pointer ${expandedProject === project.id
                                        ? 'border-[#00ff41] bg-[#0d1117]'
                                        : 'border-[#30363d] hover:border-[#00ff41]'
                                        }`}
                                    onClick={() => setExpandedProject(
                                        expandedProject === project.id ? null : project.id
                                    )}
                                >
                                    <div className="p-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[#ffd700]">📁</span>
                                            <span className="text-[#0ea5e9]">{project.terminalName}/</span>
                                            <span className="text-[#8b949e] text-xs ml-auto">
                                                [CLICK TO EXPAND]
                                            </span>
                                        </div>
                                        <div className="pl-6">
                                            <div className="text-[#00ff41] terminal-glow">
                                                {'>'} {project.terminalTitle}
                                            </div>
                                            <div className="text-[#8b949e] mt-1 text-xs">
                                                {project.terminalDesc}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Expanded content */}
                                    <motion.div
                                        initial={false}
                                        animate={{
                                            height: expandedProject === project.id ? 'auto' : 0,
                                            opacity: expandedProject === project.id ? 1 : 0,
                                        }}
                                        className="overflow-hidden border-t border-[#30363d]"
                                    >
                                        <div className="p-4 bg-[#0d1117]">
                                            <div className="text-[#8b949e] mb-2">{'// '} TOOLS UTILIZED:</div>
                                            <div className="flex flex-wrap gap-2">
                                                {project.terminalCommands.map((cmd) => (
                                                    <span
                                                        key={cmd}
                                                        className="px-2 py-1 bg-[#161b22] border border-[#30363d] text-[#00ff41] text-xs"
                                                    >
                                                        $ {cmd}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div variants={itemVariants} className="mt-6 text-[#8b949e]">
                            {'// '} Additional case files are classified. Access level: RESTRICTED
                        </motion.div>
                    </div>
                </motion.div>
            </section>
        );
    }

    // Recruiter Mode
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50">
            <motion.div
                className="max-w-5xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
            >
                <motion.h2
                    variants={itemVariants}
                    className="text-3xl font-bold text-slate-900 mb-4 text-center"
                >
                    Projects
                </motion.h2>
                <motion.p
                    variants={itemVariants}
                    className="text-slate-500 text-center mb-12"
                >
                    Hands-on security projects and lab environments
                </motion.p>

                <div className="grid gap-6 md:grid-cols-3">
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300"
                            whileHover={{ y: -8 }}
                        >
                            {/* Gradient header */}
                            <div className={`h-32 bg-gradient-to-br ${project.color} p-6 flex items-end`}>
                                <div className="flex items-center justify-between w-full">
                                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white">
                                        <project.icon size={24} />
                                    </div>
                                    <ExternalLink
                                        size={18}
                                        className="text-white/70 group-hover:text-white transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium hover:bg-blue-100 hover:text-blue-600 transition-colors"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
