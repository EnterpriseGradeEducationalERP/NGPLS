import React from 'react'
import { Metadata } from 'next'
import { Download } from 'lucide-react'
import HeroWithFormCompact from '@/components/programs/landing/HeroWithFormCompact'
import BatchSchedule from '@/components/programs/landing/BatchSchedule'
import BenefitsGrid from '@/components/programs/landing/BenefitsGrid'
import PortfolioShowcase from '@/components/programs/landing/PortfolioShowcase'

import CurriculumAccordion from '@/components/programs/CurriculumAccordion'
import Mentors from '@/components/programs/landing/Mentors'
import Testimonials from '@/components/programs/landing/Testimonials'

import FinalCTA from '@/components/programs/landing/FinalCTA'
import FAQ from '@/components/programs/FAQ'
import CareerServices from '@/components/programs/CareerServices'

export const metadata: Metadata = {
  title: 'Product Management Certification | NextGen Product Labs',
  description: 'Become a job-ready Product Manager in 12 weeks. Master PRDs, Roadmap, and Product Strategy with live mentorship and real-world capstone projects.',
}

const ProductManagement = () => {
  const heroStats = {
    courses: "10+",
    students: "1,500+",
    sessions: "500+"
  }

  const batches = [
    { programName: "Product Management - Feb Cohort", startDate: "15th Feb 2025", timing: "07:30 PM - 09:30 PM", mode: "Live Online", status: "Filling Fast", batchType: "Weekday" },
    { programName: "Product Management - Mar Cohort", startDate: "01st Mar 2025", timing: "10:00 AM - 12:00 PM", mode: "Live Online", status: "Open", batchType: "Weekend" },
    { programName: "Product Strategy Intensive", startDate: "10th Mar 2025", timing: "08:00 PM - 10:00 PM", mode: "Weekend Only", status: "Few Seats Left", batchType: "Weekend" },
  ]

  const benefits = [
    "Industry experts with 10+ years of experience will train students.",
    "Help the students in building a live PM portfolio with real PRDs.",
    "Certificate of Completion and Letter of Recommendation.",
    "Hands-on training on tools like Jira, Figma, and Mixpanel.",
    "1:1 Mock Interviews to crack Top Tech companies.",
    "Resume and LinkedIn Profile Optimization."
  ]

  const modules = [
    {
      title: "Module 1: Product Thinking & Fundamentals",
      duration: "Week 1",
      topics: ["What is Product Management?", "Product Lifecycle", "PM Archetypes"],
      outcomes: ["Understand the PM role", "Adopt a product mindset"]
    },
    {
      title: "Module 2: Customer Empathy & Discovery",
      duration: "Week 2",
      topics: ["User Personas", "Jobs To Be Done (JTBD)", "User Interviews"],
      outcomes: ["Create detailed personas", "Conduct effective user research"]
    },
    {
      title: "Module 3: Market Research & Competitive Analysis",
      duration: "Week 3",
      topics: ["TAM/SAM/SOM", "Competitor Benchmarking", "SWOT Analysis"],
      outcomes: ["Identify market opportunities", "Position your product effectively"]
    },
    {
      title: "Module 10: Capstone Project",
      duration: "Week 11-12",
      topics: ["End-to-End Product Case Study", "Presentation Skills", "Portfolio Building"],
      outcomes: ["Build a portfolio-ready case study", "Present to senior leaders"]
    }
  ]



  const faqs = [
    {
      question: "Do I need technical experience to join?",
      answer: "No! This program is designed for people from all backgrounds. We include a module on 'Technical Fluency' to give you exactly what you need to know to work with engineers."
    },
    {
      question: "What is the time commitment?",
      answer: "For the Cohort edition, expect to spend about 8-10 hours per week. This includes watching lessons, attending live sessions, and working on your capstone project."
    },
    {
      question: "Is there any placement assistance provided?",
      answer: "Yes! We offer dedicated career support, including 1:1 resume reviews, LinkedIn profile optimization, and mock interviews. We also share exclusive job openings from our hiring partners."
    },
    {
      question: "What tools will I learn during the program?",
      answer: "You will get hands-on experience with industry-standard tools like Jira (for backlog management), Figma (for wireframing), Mixpanel (for analytics), and whimsical (for roadmapping)."
    },
    {
      question: "Can I pay in installments?",
      answer: "Absolutely. We offer flexible EMI options starting at just $99/month. You can choose a plan that fits your budget during the checkout process."
    },
    {
      question: "Will I get a certificate after completion?",
      answer: "Yes, upon successfully completing the course and the capstone project, you will be awarded an industry-recognized Product Management Certification from NextGen Product Labs."
    },
    {
      question: "What happens if I miss a live session?",
      answer: "Don't worry! All live sessions are recorded and uploaded to your learning dashboard within 24 hours. You can watch them at your own pace whenever you have time."
    },
    {
      question: "Is this course suitable for freshers?",
      answer: "Yes, this course is perfect for freshers looking to break into Product Management. We start from the fundamentals and guide you through building a portfolio that makes you hireable."
    }
  ]

  return (
    <main className="min-h-screen bg-brand-off font-sans overflow-x-hidden">
      <HeroWithFormCompact
        title="Transform Your Career into Product Management"
        subtitle="Master the skills, build a portfolio, and land your first PM role with our job-ready curriculum."
        stats={heroStats}
        formId="xwvvvqrv"
      />

      <BatchSchedule batches={batches} />

      <div id="benefits">
        <BenefitsGrid
          title="What is the Product Management Program?"
          benefits={benefits}
        />
      </div>

      <PortfolioShowcase />

      <section id="curriculum" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-[#1a365d]">Detailed Curriculum</h2>
            <p className="text-gray-500 mt-2">12 Weeks • Live Online • Project-Based</p>
          </div>
          <button className="mt-4 md:mt-0 flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-xl font-semibold transition-colors">
            <Download className="w-5 h-5" />
            Download Curriculum PDF
          </button>
        </div>

        {/* Week-wise Timeline */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { title: "Product Foundations", weeks: "Week 1-2" },
            { title: "PRDs & Roadmaps", weeks: "Week 3-4" },
            { title: "Metrics & execution", weeks: "Week 5-6" },
            { title: "Capstone & Interview", weeks: "Week 7-8" }
          ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center">
              <div className="text-xs font-bold text-brand-red uppercase mb-1">{item.weeks}</div>
              <div className="font-bold text-gray-900 text-sm">{item.title}</div>
            </div>
          ))}
        </div>

        <CurriculumAccordion modules={modules} />
      </section>

      <div id="mentors">
        <Mentors />
      </div>

      <div id="testimonials">
        <Testimonials />
      </div>

      <CareerServices />

      <div id="faq">
        <FAQ faqs={faqs} />
      </div>

      <FinalCTA />
    </main>
  )
}

export default ProductManagement
