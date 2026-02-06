"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Image from 'next/image'

interface Testimonial {
    name: string
    role: string
    quote: string
    rating: number
    image: string
}

interface TestimonialsProps {
    title?: string
    testimonials?: Testimonial[]
}

const Testimonials: React.FC<TestimonialsProps> = ({
    title = "Don't Just Take Our Word For It",
    testimonials = [
        {
            name: "Priya Sharma",
            role: "Associate PM @ Swiggy",
            quote: "The practical approach to building PRDs and the mentorship helped me crack my dream role at Swiggy. Best investment for my career!",
            rating: 5,
            image: "https://ui-avatars.com/api/?name=Priya+Sharma&background=random"
        },
        {
            name: "Rahul Verma",
            role: "Product Analyst @ CRED",
            quote: "I was from a non-tech background, but the Technical Fluency module and the hands-on projects gave me the confidence to switch.",
            rating: 5,
            image: "https://ui-avatars.com/api/?name=Rahul+Verma&background=random"
        },
        {
            name: "Amit Patel",
            role: "APM @ Paytm",
            quote: "The mock interviews were a game changer. Getting feedback from a real PM helped me identify my weak spots and improve.",
            rating: 5,
            image: "https://ui-avatars.com/api/?name=Amit+Patel&background=random"
        }
    ]
}) => {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-100 scroll-mt-24">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-brand-red font-bold tracking-wider uppercase text-sm mb-2 block">Student Success Stories</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">
                        {title}
                    </h2>
                    <div className="w-24 h-1.5 bg-brand-red mx-auto rounded-full" />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all border border-gray-100 relative"
                        >
                            <Quote className="absolute top-6 right-6 w-10 h-10 text-gray-100 fill-gray-100" />

                            <div className="flex gap-1 text-yellow-500 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-current" />
                                ))}
                            </div>

                            <p className="text-gray-700 leading-relaxed mb-6 italic relative z-10">
                                "{testimonial.quote}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="relative w-12 h-12 flex-shrink-0">
                                    <Image
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        fill
                                        className="rounded-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials
