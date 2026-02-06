"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import Link from 'next/link'

interface PricingTier {
    name: string
    price: string
    description: string
    features: string[]
    isPopular?: boolean
    ctaText?: string
    ctaLink?: string
}

interface PricingCardProps {
    tiers: PricingTier[]
}

const PricingCard: React.FC<PricingCardProps> = ({ tiers }) => {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Invest in Your Career</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Choose the clear path to your next role. No hidden fees, just result-oriented learning.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative rounded-3xl p-8 ${tier.isPopular
                                    ? 'bg-gray-900 text-white shadow-2xl scale-105 border-2 border-brand-red'
                                    : 'bg-white border text-gray-900 border-gray-200 shadow-xl'
                                }`}
                        >
                            {tier.isPopular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                                    <Star className="w-3.5 h-3.5 fill-current" />
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                            <p className={`mb-6 text-sm ${tier.isPopular ? 'text-gray-400' : 'text-gray-500'}`}>
                                {tier.description}
                            </p>

                            <div className="mb-8">
                                <span className="text-4xl font-bold">{tier.price}</span>
                                <span className={`text-sm ml-2 ${tier.isPopular ? 'text-gray-400' : 'text-gray-500'}`}>one-time</span>
                            </div>

                            <Link
                                href={tier.ctaLink || '/contact'}
                                className={`block w-full text-center py-4 rounded-xl font-bold transition-all ${tier.isPopular
                                        ? 'bg-brand-red hover:bg-red-600 text-white shadow-lg shadow-brand-red/25'
                                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                                    }`}
                            >
                                {tier.ctaText || 'Enroll Now'}
                            </Link>

                            <div className="mt-8 space-y-4">
                                {tier.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className={`mt-0.5 rounded-full p-0.5 ${tier.isPopular ? 'bg-brand-red/20' : 'bg-green-100'}`}>
                                            <Check className={`w-3.5 h-3.5 ${tier.isPopular ? 'text-brand-red' : 'text-green-600'}`} />
                                        </div>
                                        <span className={`text-sm ${tier.isPopular ? 'text-gray-300' : 'text-gray-600'}`}>
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default PricingCard
