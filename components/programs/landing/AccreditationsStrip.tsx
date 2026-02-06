"use client"

import React from 'react'

const AccreditationsStrip = () => {
    // Placeholder logos - in a real app these would be Image components
    const partners = [
        { name: "Deloitte", color: "text-green-600" },
        { name: "NASSCOM", color: "text-red-600" },
        { name: "IIM", color: "text-blue-800" },
        { name: "Analytics India", color: "text-orange-500" },
        { name: "Silicon India", color: "text-blue-600" },
    ]

    return (
        <section className="py-12 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h3 className="text-2xl font-bold text-[#1a365d] mb-2 uppercase tracking-wide">
                    Our Accreditations & Partners
                </h3>
                <div className="w-24 h-1 bg-brand-red mx-auto mb-10 rounded-full" />

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 grayscale hover:grayscale-0 transition-all duration-500">
                    {partners.map((partner) => (
                        <div key={partner.name} className={`text-3xl font-black ${partner.color} opacity-80 hover:opacity-100 cursor-default select-none`}>
                            {partner.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AccreditationsStrip
