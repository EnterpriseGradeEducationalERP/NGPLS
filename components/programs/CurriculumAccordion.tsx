"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, BookOpen, Clock, Target } from 'lucide-react'

interface Module {
    title: string
    duration: string
    topics: string[]
    outcomes: string[]
}

interface CurriculumAccordionProps {
    modules: Module[]
}

const CurriculumAccordion: React.FC<CurriculumAccordionProps> = ({ modules }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <div className="space-y-4">
            {modules.map((module, index) => (
                <motion.div
                    key={index}
                    initial={false}
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index
                            ? 'border-brand-red ring-1 ring-brand-red/20 bg-white shadow-lg'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                >
                    <button
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        className="w-full flex items-center justify-between p-6 text-left"
                    >
                        <div className="flex items-center gap-4">
                            <div className={`
                flex items-center justify-center w-12 h-12 rounded-xl text-lg font-bold transition-colors duration-300
                ${openIndex === index ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-500'}
              `}>
                                {index + 1}
                            </div>
                            <div>
                                <h3 className={`text-lg font-bold transition-colors ${openIndex === index ? 'text-brand-red' : 'text-gray-900'}`}>
                                    {module.title}
                                </h3>
                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" /> {module.duration}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <ChevronDown
                            className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-brand-red' : ''}`}
                        />
                    </button>

                    <AnimatePresence>
                        {openIndex === index && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                            >
                                <div className="px-6 pb-6 pt-0 border-t border-gray-100">
                                    <div className="grid md:grid-cols-2 gap-8 pt-6">
                                        <div>
                                            <h4 className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                                                <BookOpen className="w-5 h-5 text-brand-red" />
                                                What you'll learn
                                            </h4>
                                            <ul className="space-y-2">
                                                {module.topics.map((topic, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                                                        {topic}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                                                <Target className="w-5 h-5 text-brand-red" />
                                                Key Outcomes
                                            </h4>
                                            <ul className="space-y-2">
                                                {module.outcomes.map((outcome, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                                        {outcome}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            ))}
        </div>
    )
}

export default CurriculumAccordion
