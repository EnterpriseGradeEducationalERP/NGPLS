"use client"

import React from 'react'
import { CheckSquare } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface BenefitsGridProps {
    title: string
    benefits: string[]
    imageSrc?: string // Optional image override
}

const BenefitsGrid: React.FC<BenefitsGridProps> = ({ title, benefits }) => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 overflow-hidden scroll-mt-24">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">Why Choose Us</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a365d] mb-4">
                        {title}
                    </h2>
                    <div className="w-24 h-1.5 bg-brand-red mx-auto rounded-full" />
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Animated Illustration Area */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-square max-w-lg mx-auto flex items-center justify-center">
                            {/* Animated Background Blob */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-tr from-blue-100/40 via-purple-100/40 to-red-100/40 rounded-full blur-3xl animate-pulse" />

                            {/* Main Dashboard Interface SVG */}
                            <motion.div
                                className="relative z-10 w-full h-full"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
                                    {/* Main Card Background - Glassmorphism */}
                                    <rect x="50" y="50" width="400" height="400" rx="30" fill="white" fillOpacity="0.9" />
                                    <rect x="50" y="50" width="400" height="400" rx="30" stroke="url(#paint0_linear)" strokeWidth="2" />

                                    {/* Header Section */}
                                    <rect x="80" y="90" width="60" height="12" rx="4" fill="#E2E8F0" />
                                    <rect x="80" y="115" width="100" height="6" rx="3" fill="#EDF2F7" />
                                    <circle cx="410" cy="105" r="15" fill="#FEE2E2" />
                                    <circle cx="410" cy="105" r="6" fill="#EF4444" />

                                    {/* Chart Area */}
                                    <g transform="translate(80, 180)">
                                        {/* Grid Lines */}
                                        <line x1="0" y1="0" x2="340" y2="0" stroke="#F1F5F9" strokeWidth="2" />
                                        <line x1="0" y1="50" x2="340" y2="50" stroke="#F1F5F9" strokeWidth="2" />
                                        <line x1="0" y1="100" x2="340" y2="100" stroke="#F1F5F9" strokeWidth="2" />
                                        <line x1="0" y1="150" x2="340" y2="150" stroke="#F1F5F9" strokeWidth="2" />

                                        {/* Animated Line Chart */}
                                        <motion.path
                                            d="M0 150 C50 150 50 100 100 80 C150 60 180 120 230 90 C280 60 300 20 340 0"
                                            stroke="url(#paint1_linear)"
                                            strokeWidth="5"
                                            strokeLinecap="round"
                                            initial={{ pathLength: 0 }}
                                            whileInView={{ pathLength: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 2, ease: "easeInOut" }}
                                        />

                                        {/* Data Areas (Area under curve simulated) */}
                                        <motion.path
                                            d="M0 150 C50 150 50 100 100 80 C150 60 180 120 230 90 C280 60 300 20 340 0 V 150 H 0 Z"
                                            fill="url(#paint2_linear)"
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 0.2 }}
                                            transition={{ delay: 1, duration: 1 }}
                                        />
                                    </g>

                                    {/* Stats Cards at Bottom */}
                                    <g transform="translate(80, 360)">
                                        <rect width="160" height="60" rx="12" fill="#F8FAFC" />
                                        <text x="20" y="25" fontFamily="sans-serif" fontSize="10" fill="#64748B" fontWeight="bold">PLACEMENT RATE</text>
                                        <text x="20" y="48" fontFamily="sans-serif" fontSize="20" fill="#1E293B" fontWeight="bold">94%</text>

                                        <rect x="180" width="160" height="60" rx="12" fill="#F8FAFC" />
                                        <text x="200" y="25" fontFamily="sans-serif" fontSize="10" fill="#64748B" fontWeight="bold">AVG HIKE</text>
                                        <text x="200" y="48" fontFamily="sans-serif" fontSize="20" fill="#1E293B" fontWeight="bold">150%</text>
                                    </g>

                                    {/* Floating Skill Badge 1 */}
                                    <motion.g
                                        initial={{ y: 20, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.5, type: "spring" }}
                                    >
                                        <rect x="340" y="160" width="120" height="50" rx="12" fill="white" filter="url(#dropShadow)" />
                                        <circle cx="365" cy="185" r="8" fill="#3B82F6" />
                                        <text x="382" y="190" fontFamily="sans-serif" fontSize="12" fill="#1E293B" fontWeight="600">Strategy</text>
                                    </motion.g>

                                    {/* Floating Skill Badge 2 */}
                                    <motion.g
                                        initial={{ y: 20, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.7, type: "spring" }}
                                    >
                                        <rect x="40" y="240" width="120" height="50" rx="12" fill="white" filter="url(#dropShadow)" />
                                        <circle cx="65" cy="265" r="8" fill="#10B981" />
                                        <text x="82" y="270" fontFamily="sans-serif" fontSize="12" fill="#1E293B" fontWeight="600">Analytics</text>
                                    </motion.g>

                                    {/* Definition of Gradients and Filters */}
                                    <defs>
                                        <linearGradient id="paint0_linear" x1="50" y1="50" x2="450" y2="450" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#E2E8F0" />
                                            <stop offset="1" stopColor="white" />
                                        </linearGradient>
                                        <linearGradient id="paint1_linear" x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#FC2F32" />
                                            <stop offset="1" stopColor="#3B82F6" />
                                        </linearGradient>
                                        <linearGradient id="paint2_linear" x1="170" y1="0" x2="170" y2="150" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#FC2F32" />
                                            <stop offset="1" stopColor="white" stopOpacity="0" />
                                        </linearGradient>
                                        <filter id="dropShadow" x="0" y="0" width="200" height="200" filterUnits="userSpaceOnUse">
                                            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e293b" floodOpacity="0.1" />
                                        </filter>
                                    </defs>
                                </svg>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Right: Benefits List */}
                    <div className="space-y-5">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.02, x: 10 }}
                                className="group flex items-center gap-6 p-6 bg-white rounded-2xl shadow-sm hover:shadow-2xl border border-gray-100 hover:border-brand-blue/30 transition-all duration-300 cursor-default relative overflow-hidden"
                            >
                                {/* Hover Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="relative flex-shrink-0 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                                    <CheckSquare className="w-6 h-6 text-white" strokeWidth={3} />
                                </div>

                                <p className="relative text-base text-gray-700 font-semibold group-hover:text-amber-600 transition-colors truncate">
                                    {benefit}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BenefitsGrid
