'use client';

import { useTheme } from '@/context/ThemeContext';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, Calendar, MapPin } from 'lucide-react';

const experiences = [
    {
        id: 1,
        terminalDate: '[2015-2021]',
        terminalModule: '[RDX_INFRASTRUCTURE]',
        terminalAction: '[INIT]',
        terminalUser: 'Haseeb (Technician)',
        terminalTask: 'Maintained 20+ Node Network',
        terminalStatus: 'RESOLVED hardware failures in real-time.',
        terminalLogs: [
            '> Configured routers, switches, ethernet cables',
            '> Managed 20+ workstations daily',
            '> Troubleshot LAN connectivity issues',
            '> Maintained uptime for gaming/browsing clients',
        ],

        role: 'Network Support Technician / Infrastructure Support',
        company: 'RDX Cyber Cafe',
        location: 'Rawalpindi, Pakistan',
        period: '2015 – 2021',
        description: 'Supported daily network and system operations in a live production environment. Configured routers, troubleshot LAN connectivity, and managed standalone server operations.',
        achievements: [
            'Managed 20+ workstation network',
            'Real-time hardware troubleshooting',
            'Router & switch configuration',
            '6 years hands-on experience',
        ],
        icon: Building2,
    },
    {
        id: 2,
        terminalDate: '[2023-PRESENT]',
        terminalModule: '[ACADEMIC_TRAINING]',
        terminalAction: '[PROCESS]',
        terminalUser: 'Haseeb (Student)',
        terminalTask: 'BS Cyber Security',
        terminalStatus: 'Focus: Malware Analysis & SOC Operations.',
        terminalLogs: [
            '> Enrolled in BS Cybersecurity program',
            '> Specialization: Malware Analysis, SOC Ops',
            '> Active CTF competition participant',
            '> Top performer: 1st Semester CGPA 3.31',
        ],

        role: 'BS Cybersecurity Student',
        company: 'Academic Institution',
        location: 'Pakistan',
        period: '2023 – Present',
        description: 'Pursuing a Bachelor\'s degree in Cybersecurity with focus on Malware Analysis and SOC Operations. Active participation in CTF competitions and hands-on lab exercises.',
        achievements: [
            'Focus: Malware Analysis & SOC',
            'CTF Competition Participant',
            'Top of Class - 1st Semester',
            'CEH Certification Obtained',
        ],
        icon: GraduationCap,
    },
];

export default function Experience() {
    const { isTerminal } = useTheme();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
    };

    if (isTerminal) {
        return (
            <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="max-w-4xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    <motion.div variants={itemVariants} className="mb-6">
                        <span className="text-[#0ea5e9] font-mono text-lg">{'>'} journalctl</span>
                        <span className="text-white font-mono text-lg"> -u </span>
                        <span className="text-[#00ff41] font-mono text-lg">career.service</span>
                        <span className="text-white font-mono text-lg"> --since=</span>
                        <span className="text-[#ffd700] font-mono text-lg">&quot;2015-01-01&quot;</span>
                    </motion.div>

                    <div className="space-y-6">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                variants={itemVariants}
                                className="border border-[#30363d] bg-[#161b22] overflow-hidden group hover:border-[#00ff41] transition-colors"
                            >
                                {/* Header */}
                                <div className="flex items-center justify-between px-4 py-2 bg-[#0d1117] border-b border-[#30363d]">
                                    <div className="flex items-center gap-2 font-mono text-sm">
                                        <span className="text-[#0ea5e9]">{exp.terminalDate}</span>
                                        <span className="text-[#ffd700]">{exp.terminalModule}</span>
                                        <span className="text-[#27ca40]">{exp.terminalAction}</span>
                                    </div>
                                    <span className="text-[#8b949e] text-xs">PID: {1000 + index}</span>
                                </div>

                                {/* Body */}
                                <div className="p-4 font-mono text-sm">
                                    <div className="text-[#8b949e] mb-2">
                                        <span className="text-white">User:</span> {exp.terminalUser}
                                    </div>
                                    <div className="text-[#00ff41] mb-3 terminal-glow">
                                        <span className="text-[#8b949e]">Task:</span> {exp.terminalTask}
                                    </div>

                                    {/* Log entries */}
                                    <div className="space-y-1 border-l-2 border-[#30363d] pl-4 ml-2">
                                        {exp.terminalLogs.map((log, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                viewport={{ once: true }}
                                                className="text-[#8b949e] hover:text-[#00ff41] transition-colors"
                                            >
                                                {log}
                                            </motion.div>
                                        ))}
                                    </div>

                                    <div className="mt-3 pt-3 border-t border-[#30363d]">
                                        <span className="text-[#8b949e]">Status:</span>{' '}
                                        <span className="text-[#27ca40]">✓ {exp.terminalStatus}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>
        );
    }

    // Recruiter Mode
    return (
        <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
            <motion.div
                className="max-w-4xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
            >
                <motion.h2
                    variants={itemVariants}
                    className="text-3xl font-bold text-slate-900 mb-4 text-center"
                >
                    Experience
                </motion.h2>
                <motion.p
                    variants={itemVariants}
                    className="text-slate-500 text-center mb-12"
                >
                    Professional journey from infrastructure support to cybersecurity
                </motion.p>

                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-500 transform md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                variants={itemVariants}
                                className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-lg transform md:-translate-x-1/2 z-10"></div>

                                {/* Date badge (center on desktop) */}
                                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 -top-8 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                                    {exp.period}
                                </div>

                                {/* Card */}
                                <div className={`w-full md:w-[calc(50%-2rem)] ml-12 md:ml-0 ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                                    <motion.div
                                        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all card-3d"
                                        whileHover={{ y: -5 }}
                                    >
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className="p-3 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl text-blue-600">
                                                <exp.icon size={24} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-lg font-bold text-slate-900">{exp.role}</h3>
                                                <p className="text-blue-600 font-medium">{exp.company}</p>
                                                <div className="flex flex-wrap gap-4 text-slate-500 text-sm mt-1">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar size={14} />
                                                        {exp.period}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MapPin size={14} />
                                                        {exp.location}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-slate-600 mb-4">{exp.description}</p>

                                        <div className="flex flex-wrap gap-2">
                                            {exp.achievements.map((achievement) => (
                                                <span
                                                    key={achievement}
                                                    className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium"
                                                >
                                                    {achievement}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
