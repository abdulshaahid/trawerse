"use client";

import { Card, CardContent } from '@/components/ui/card'
import { Clock, Sparkles } from 'lucide-react'
import DisplayCards from '@/components/ui/display-cards'
import { OrbitingCircles } from '@/components/ui/orbiting-circles'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCode, faTerminal, faServer, faDatabase, faCodeBranch, faRocket } from '@fortawesome/free-solid-svg-icons'
import { AnimatedBeamMultipleOutputDemo } from '@/components/ui/animated-beam-demo'
import SystemMonitor from '@/components/ui/system-monitor'
import ScalabilityMetrics from '@/components/ui/scalability-metrics'
import { motion } from 'framer-motion'

// Reusable subtle moving ambient light for bento cards (GPU-composited transforms)
function AmbientLight({ color = 'rgba(255,255,255,0.07)', duration = 8 }: { color?: string; duration?: number }) {
    return (
        <motion.div
            className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none z-0 transform-gpu"
            style={{
                background: `radial-gradient(circle, ${color} 0%, transparent 55%)`,
                filter: 'blur(32px)',
                willChange: 'transform',
            }}
            animate={{
                x: ['-10%', '60%', '40%', '-5%', '-10%'],
                y: ['-15%', '10%', '55%', '40%', '-15%'],
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
        />
    )
}

export function WhyChooseTrawerse() {
    return (
        <section id="features" className="relative mt-12 py-16 md:py-32 overflow-hidden">
            {/* Background subtle glow */}
            <motion.div 
                className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"
                initial={{ opacity: 0 }} 
                whileInView={{ opacity: 1 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.8, ease: "easeOut" }}
            />
            <motion.div 
                className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"
                initial={{ opacity: 0 }} 
                whileInView={{ opacity: 1 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            />
            <div className="relative mx-auto max-w-7xl px-3 sm:px-4 md:px-6">
                {/* Section Header */}
                <div className="mb-10 space-y-2 text-center md:text-left">
                    <motion.h2
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold overflow-hidden"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.55,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <span className="bg-white/80 bg-clip-text text-transparent">
                            Why Choose{" "}
                        </span>
                        <span className="text-accent">
                            Us
                        </span>
                    </motion.h2>
                    <motion.p
                        className="text-white/70 text-sm sm:text-base md:text-xl max-w-2xl mx-auto md:mx-0 leading-relaxed"
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.5,
                            delay: 0.1,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        At Trawerse, <strong className="font-semibold text-white/80">uncompromising quality</strong> and <strong className="font-semibold text-white/80">ironclad security</strong> aren&apos;t promises. They&apos;re our <strong className="font-semibold text-white/80">baseline</strong>.
                    </motion.p>
                </div>

                <div className="relative">
                    <div className="relative z-10 grid grid-cols-6 gap-3 mx-2 sm:mx-0">
                        {/* 1. Pixel-Perfect Design */}
                        <motion.div
                            className="relative col-span-full flex lg:col-span-2"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                        >
                            <Card 
                                className="relative w-full overflow-hidden rounded-3xl backdrop-blur-xl bg-white/[0.02] border-white/5 group transition-all duration-500 hover:border-white/10" 
                                style={{ background: 'rgba(255, 255, 255, 0.02)' }}
                            >
                                <AmbientLight color="rgba(139, 92, 246, 0.18)" duration={9} />
                                <CardContent className="relative m-auto w-full pt-6 pb-16 z-10">
                                    <h2 className="text-2xl font-semibold text-center mb-2 text-white">
                                        Pixel-Perfect
                                    </h2>
                                    <p className="text-foreground/50 text-center mb-8">
                                        Every pixel matters. We craft designs with meticulous attention to detail.
                                    </p>
                                    <DisplayCards
                                        cards={[
                                            {
                                                icon: <Sparkles className="size-4 text-blue-400" />,
                                                title: "Design Excellence",
                                                description: "100% Design Accuracy",
                                                date: "Every Detail Matters",
                                                iconClassName: "bg-blue-500/20 ring-blue-500/30",
                                                titleClassName: "text-blue-400",
                                                className: "[grid-area:stack] scale-95 hover:scale-100 hover:-translate-y-12 hover:translate-x-2 data-[active=true]:scale-100 data-[active=true]:-translate-y-12 data-[active=true]:translate-x-2 transition-all duration-500",
                                            },
                                            {
                                                icon: <Sparkles className="size-4 text-purple-400" />,
                                                title: "Quality First",
                                                description: "No Compromises Ever",
                                                date: "Guaranteed Excellence",
                                                iconClassName: "bg-purple-500/20 ring-purple-500/30",
                                                titleClassName: "text-purple-400",
                                                className: "[grid-area:stack] translate-x-12 translate-y-8 hover:-translate-y-4 hover:translate-x-14 scale-[0.97] hover:scale-100 data-[active=true]:-translate-y-4 data-[active=true]:translate-x-14 data-[active=true]:scale-100 transition-all duration-500",
                                            },
                                            {
                                                icon: <Sparkles className="size-4 text-emerald-400" />,
                                                title: "Professional",
                                                description: "Enterprise-Grade Quality",
                                                date: "Every Single Time",
                                                iconClassName: "bg-emerald-500/20 ring-emerald-500/30",
                                                titleClassName: "text-emerald-400",
                                                className: "[grid-area:stack] translate-x-24 translate-y-16 hover:translate-y-6 hover:translate-x-26 data-[active=true]:translate-y-6 data-[active=true]:translate-x-26 transition-all duration-500",
                                            },
                                        ]}
                                    />
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* 2. Security-Driven Development */}
                        <motion.div
                            className="relative col-span-full sm:col-span-3 lg:col-span-2"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                        >
                            <Card 
                                className="relative w-full h-full overflow-hidden rounded-3xl backdrop-blur-xl bg-white/[0.02] border-white/5 group transition-all duration-500 hover:border-white/10" 
                                style={{ background: 'rgba(255, 255, 255, 0.02)' }}
                            >
                                <AmbientLight color="rgba(59, 130, 246, 0.18)" duration={10} />
                                <CardContent className="pt-6 relative z-10">
                                    <div className="space-y-2 mb-4 text-center">
                                        <h2 className="text-xl font-medium transition text-white">Security-Driven Development</h2>
                                        <p className="text-sm text-foreground/70">Building secure, robust systems from the ground up</p>
                                    </div>
                                    <div className="mt-4">
                                        <SystemMonitor />
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* 3. Feature-Rich & Scalable */}
                        <motion.div
                            className="relative col-span-full sm:col-span-3 lg:col-span-2"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                        >
                            <Card 
                                className="group relative w-full h-full overflow-hidden rounded-3xl backdrop-blur-xl bg-white/[0.02] border-white/5 transition-all duration-500 hover:border-white/10" 
                                style={{ background: 'rgba(255, 255, 255, 0.02)' }}
                            >
                                <AmbientLight color="rgba(16, 185, 129, 0.18)" duration={8} />
                                <CardContent className="pt-5 pb-2 relative z-10">
                                    <div className="space-y-1 mb-2 text-center">
                                        <h2 className="text-xl font-medium transition text-white">Feature-Rich & Scalable</h2>
                                        <p className="text-sm text-foreground/70">Built to perform and grow with your vision</p>
                                    </div>
                                    <div className="mt-0">
                                        <ScalabilityMetrics />
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* 4. Any Project. Any Scale */}
                        <motion.div
                            className="relative col-span-full lg:col-span-3"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                        >
                            <Card 
                                className="relative w-full h-full overflow-hidden rounded-3xl backdrop-blur-xl bg-white/[0.02] border-white/5 transition-all duration-500 hover:border-white/10" 
                                style={{ background: 'rgba(255, 255, 255, 0.02)' }}
                            >
                                <AmbientLight color="rgba(168, 85, 247, 0.18)" duration={11} />
                                <CardContent className="grid h-full pt-6 sm:grid-cols-2 relative z-10">
                                    <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                        <div className="space-y-2">
                                            <h2 className="text-2xl font-medium transition text-white">Any Project. Any Scale</h2>
                                            <p className="text-foreground/50">From mobile apps & scalable SaaS to enterprise cybersecurity, custom ERPs, CRMs & software — we build anything you envision.</p>
                                        </div>
                                    </div>
                                    <div className="relative flex h-full items-center justify-center -my-3 sm:-my-6 min-h-[280px]">
                                        <AnimatedBeamMultipleOutputDemo />
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* 5. Always On Time */}
                        <motion.div
                            className="relative col-span-full lg:col-span-3"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                        >
                            <Card 
                                className="relative w-full h-full overflow-hidden rounded-3xl backdrop-blur-xl bg-white/[0.02] border-white/5 transition-all duration-500 hover:border-white/10" 
                                style={{ background: 'rgba(255, 255, 255, 0.02)' }}
                            >
                                <AmbientLight color="rgba(16, 185, 129, 0.18)" duration={8} />
                                <CardContent className="grid h-full pt-6 sm:grid-cols-[1fr_1.15fr] xl:grid-cols-2 relative z-10">
                                    <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                        <div className="space-y-2">
                                            <h2 className="text-2xl font-medium transition text-white">Always On Time</h2>
                                            <p className="text-foreground/50">Deadlines aren&apos;t optional here. We deliver on time — without cutting corners.</p>
                                        </div>
                                    </div>
                                    <div className="relative flex h-full items-center justify-center mt-3 sm:-my-6 lg:-mt-9 min-h-[280px]">
                                        <div className="relative flex items-center justify-center size-[280px] shrink-0 scale-100 sm:scale-[0.8] md:scale-[0.82] lg:scale-[0.82] xl:scale-100 origin-center transition-transform duration-300">
                                            {/* Center icon */}
                                            <div 
                                                className="absolute size-16 rounded-full bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center shadow-lg overflow-hidden"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                                                <Clock className="size-8 text-gray-400 relative z-10" strokeWidth={1.5} />
                                            </div>
                                        
                                            {/* Outer orbit - 4 icons */}
                                            <OrbitingCircles iconSize={48} radius={120} duration={25}>
                                                <div className="size-full rounded-full bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center shadow-xl overflow-hidden relative">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                                                    <FontAwesomeIcon icon={faCode} className="text-emerald-400 text-xl relative z-10" />
                                                </div>
                                                <div className="size-full rounded-full bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center shadow-xl overflow-hidden relative">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                                                    <FontAwesomeIcon icon={faTerminal} className="text-blue-400 text-xl relative z-10" />
                                                </div>
                                                <div className="size-full rounded-full bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center shadow-xl overflow-hidden relative">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                                                    <FontAwesomeIcon icon={faServer} className="text-purple-400 text-xl relative z-10" />
                                                </div>
                                                <div className="size-full rounded-full bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center shadow-xl overflow-hidden relative">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                                                    <FontAwesomeIcon icon={faDatabase} className="text-orange-400 text-xl relative z-10" />
                                                </div>
                                            </OrbitingCircles>
                                            
                                            {/* Inner orbit - 3 icons, faster */}
                                            <OrbitingCircles iconSize={36} radius={75} reverse speed={1.5} duration={20}>
                                                <div className="size-full rounded-full bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center shadow-lg overflow-hidden relative">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                                                    <FontAwesomeIcon icon={faCodeBranch} className="text-pink-400 text-lg relative z-10" />
                                                </div>
                                                <div className="size-full rounded-full bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center shadow-lg overflow-hidden relative">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                                                    <FontAwesomeIcon icon={faRocket} className="text-amber-400 text-lg relative z-10" />
                                                </div>
                                                <div className="size-full rounded-full bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center shadow-lg overflow-hidden relative">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                                                    <FontAwesomeIcon icon={faCode} className="text-cyan-400 text-lg relative z-10" />
                                                </div>
                                            </OrbitingCircles>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
