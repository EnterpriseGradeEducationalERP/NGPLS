import React from 'react'
import { Metadata } from 'next'
import { Download, FileText, Users, Linkedin, Briefcase } from 'lucide-react'
import HeroWithFormAI from '@/components/programs/landing/HeroWithFormAI'
import BatchSchedule from '@/components/programs/landing/BatchSchedule'
import BenefitsGrid from '@/components/programs/landing/BenefitsGrid'
import AccreditationsStrip from '@/components/programs/landing/AccreditationsStrip'
import CurriculumAccordion from '@/components/programs/CurriculumAccordion'

import FAQ from '@/components/programs/FAQ'
import CareerServices from '@/components/programs/CareerServices'
import FinalCTA from '@/components/programs/landing/FinalCTA'

export const metadata: Metadata = {
  title: 'AI Product Manager Certification | GenAI & LLMs | NextGen Product Labs',
  description: 'Master the future of Product Management. Learn to build AI-native products, work with LLMs, and lead AI strategy.',
}

const AIProductManager = () => {
  const batches = [
    { programName: "AI PM Bootcamp - Weekend Batch", startDate: "25th Jan 2025", timing: "10:00 AM - 01:00 PM (Sat-Sun)", mode: "Live Online", status: "Filling Fast", batchType: "Weekend" },
    { programName: "AI PM Bootcamp - Weekday Batch", startDate: "27th Jan 2025", timing: "08:00 PM - 10:00 PM (Mon-Wed-Fri)", mode: "Live Online", status: "Open", batchType: "Weekday" },
  ]

  const benefits = [
    "Build products using GenAI & AI workflows",
    "Learn AI-first product strategy & execution",
    "Design AI PRDs and feature specifications",
    "Work confidently with data/ML teams",
    "Understand AI product metrics & evaluation",
    "Build a portfolio that stands out in AI roles"
  ]

  const modules = [
    {
      title: "Module 1: AI Product Management Foundations",
      duration: "Week 1",
      topics: ["AI products vs traditional products", "AI product lifecycle & team roles", "How AI changes discovery, delivery & outcomes"],
      outcomes: ["Understand AI PM role", "Identify AI opportunities"]
    },
    {
      title: "Module 2: Understanding AI / ML for PMs (No Heavy Math)",
      duration: "Week 2",
      topics: ["What is Machine Learning & GenAI?", "Training vs Inference", "Inputs, outputs, models & datasets simplified"],
      outcomes: ["Technical fluency", "Speak the same language as engineers"]
    },
    {
      title: "Module 3: Finding the Right AI Use Cases",
      duration: "Week 3",
      topics: ["Problem framing for AI opportunities", "AI feasibility vs business impact", "Use case validation framework"],
      outcomes: ["Validate AI ideas", "Prioritize high-impact features"]
    },
    {
      title: "Module 4: GenAI Workflows & Prompt Engineering for PMs",
      duration: "Week 4",
      topics: ["Prompt structures & templates", "Prompt testing & iteration", "RAG concept (Retrieval Augmented Generation)", "AI agents overview"],
      outcomes: ["Master prompt engineering", "Understand RAG & Agents"]
    },
    {
      title: "Module 5: AI PRD (Product Requirements for AI Features)",
      duration: "Week 5",
      topics: ["Writing AI-specific PRDs", "Defining AI inputs/outputs clearly", "Edge cases & failure conditions", "Acceptance criteria for AI responses"],
      outcomes: ["Write comprehensive AI PRDs", "Manage edge cases"]
    },
    {
      title: "Module 6: Data + ML Collaboration for Product Teams",
      duration: "Week 6",
      topics: ["Working with data scientists", "Data pipelines basics", "Model evaluation concepts: accuracy, precision, recall"],
      outcomes: ["Collaborate effectively", "Evaluate model performance"]
    },
    {
      title: "Module 7: AI UX, Trust & Human-in-the-Loop Design",
      duration: "Week 7",
      topics: ["Hallucinations and reliability", "Designing AI experiences responsibly", "Guardrails & feedback loops"],
      outcomes: ["Design trustworthy AI", "Mitigate risks"]
    },
    {
      title: "Module 8: AI Product Metrics & Monitoring",
      duration: "Week 8",
      topics: ["AI feature success metrics", "Quality monitoring and iteration", "Latency, cost, satisfaction tracking", "Continuous improvement cycles"],
      outcomes: ["Track AI success", "Improve model performance"]
    },
    {
      title: "Module 9: Responsible AI, Risk & Ethics (Practical)",
      duration: "Week 9",
      topics: ["Bias & fairness basics", "Privacy, compliance awareness", "Building safe and scalable AI products"],
      outcomes: ["Ensure ethical AI", "Navigate compliance"]
    },
    {
      title: "Module 10: Capstone Project (AI Product Portfolio)",
      duration: "Week 10",
      topics: ["AI product idea selection", "AI PRD + roadmap + metrics plan", "Final presentation & mentor review", "Portfolio-ready documentation"],
      outcomes: ["Build a portfolio", "Launch your AI product"]
    }
  ]



  const faqs = [
    {
      question: "Do I need coding knowledge to join?",
      answer: "No. This program is designed for both technical and non-technical learners."
    },
    {
      question: "Are the sessions live or recorded?",
      answer: "Sessions are live, and recordings will be provided for revision."
    },
    {
      question: "Will I get a capstone project?",
      answer: "Yes, you will complete an AI Product Capstone with PRD, roadmap, and metrics."
    },
    {
      question: "Can working professionals join this program?",
      answer: "Yes. Weekend and weekday batch options are available."
    },
    {
      question: "Will I get career support?",
      answer: "Yes. We provide resume, LinkedIn, portfolio guidance, and mock interviews."
    },
    {
      question: "What roles can I apply for after this program?",
      answer: "AI Product Manager, Associate Product Manager, Product Analyst, Growth/AI PM roles."
    }
  ]

  const careerServicesList = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Resume & LinkedIn optimization",
      description: "We help you craft a resume that passes ATS and optimize your LinkedIn profile."
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Portfolio Review",
      description: "Get detailed feedback on your Capstone Project and AI PRD to showcase your skills."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Mock Interviews",
      description: "Practice AI Product & PM rounds with industry experts."
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Career Strategy Guidance",
      description: "Strategic advice on finding and landing top AI PM roles."
    }
  ]

  return (
    <main className="min-h-screen bg-brand-off font-sans">
      <HeroWithFormAI
        title="Master AI Product Management"
        subtitle="Build AI-powered products with real-world frameworks, GenAI workflows, and product strategy—designed for modern PM roles."
        formId="xpqqqlka"
      />

      <AccreditationsStrip />

      <BatchSchedule batches={batches} />

      <BenefitsGrid
        title="Why Become an AI Product Manager?"
        benefits={benefits}
      />

      <div className="text-center bg-gray-50 pt-8 pb-4">
        <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-brand-blue text-sm font-bold">
          📌 AI PM is one of the fastest-growing roles in product and tech.
        </span>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center text-[#1a365d]">AI Curriculum</h2>
        <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
          A complete step-by-step learning path to become an AI Product Manager.
          Beginner-friendly • Real-world frameworks • Practical assignments
        </p>
        <CurriculumAccordion modules={modules} />
      </section>

      <CareerServices
        title={<h2 className="text-3xl md:text-5xl font-bold mb-6">Not Just a Course.<br /><span className="text-brand-red">A Career Launchpad.</span></h2>}
        subtitle="We help you build confidence, portfolio, and interview readiness—not just watch videos."
        services={careerServicesList}
      />



      <FAQ faqs={faqs} />

      <FinalCTA
        title="Ready to Build AI Products Like a Modern PM?"
        subtitle="Start your journey with live mentorship, structured curriculum, and real-world projects."
      />
      <div className="text-center text-sm text-gray-500 pb-10 -mt-8 bg-brand-black">
        Seats are limited to ensure mentor support quality.
      </div>
    </main>
  )
}

export default AIProductManager
