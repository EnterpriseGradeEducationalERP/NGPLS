'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Hero from '@/components/Hero'
import ProgramHighlights from '@/components/ProgramHighlights'
import VirtualOfficeTeaser from '@/components/VirtualOfficeTeaser'
import TestimonialsSection from '@/components/TestimonialsSection'
import StatsSection from '@/components/StatsSection'
import PartnersSection from '@/components/PartnersSection'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ProgramHighlights />
      <VirtualOfficeTeaser />
      <TestimonialsSection />
      <StatsSection />
      <PartnersSection />
    </main>
  )
}
