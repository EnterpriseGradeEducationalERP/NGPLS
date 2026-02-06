import React from 'react'
import { Metadata } from 'next'
import { BarChart3, TrendingUp, Search, PieChart, Users, Database, Download } from 'lucide-react'
import HeroWithFormCompact from '@/components/programs/landing/HeroWithFormCompact'
import BatchSchedule from '@/components/programs/landing/BatchSchedule'
import BenefitsGrid from '@/components/programs/landing/BenefitsGrid'
// AccreditationsStrip removed to match PM page
import CurriculumAccordion from '@/components/programs/CurriculumAccordion'
import FAQ from '@/components/programs/FAQ'
import CareerServices from '@/components/programs/CareerServices'
import FinalCTA from '@/components/programs/landing/FinalCTA'
import Mentors from '@/components/programs/landing/Mentors'
import Testimonials from '@/components/programs/landing/Testimonials'
import PortfolioShowcase from '@/components/programs/landing/PortfolioShowcase'

export const metadata: Metadata = {
  title: 'Product Analytics & Growth Certification | Mixpanel & SQL | NextGen Product Labs',
  description: 'Master Product Analytics, Growth Strategies, and Data-Driven Decision Making. Learn Mixpanel, Amplitude, SQL, and A/B Testing.',
}

const ProductAnalytics = () => {
  // Stats for Hero (Even if HeroWithForm currently ignores them, we pass them for future proofing)
  const heroStats = {
    courses: "5+",
    students: "500+",
    sessions: "100+"
  }

  const batches = [
    { programName: "Growth PM Bootcamp - Weekend", startDate: "15th Feb 2025", timing: "10:00 AM - 01:00 PM (Sat-Sun)", mode: "Live Online", status: "Filling Fast", batchType: "Weekend" },
    { programName: "Product Analytics - Weekday", startDate: "18th Feb 2025", timing: "08:00 PM - 10:00 PM (Tue-Thu)", mode: "Live Online", status: "Open", batchType: "Weekday" },
  ]

  const benefits = [
    "Master the modern data stack: Mixpanel, Amplitude, SQL",
    "Learn to design and run statistically significant A/B tests",
    "Build retention strategies using cohort analysis",
    "Understand growth loops vs traditional funnels",
    "Make data-driven product decisions confidently",
    "Transition into Growth PM or Product Analyst roles"
  ]

  const modules = [
    {
      title: "Module 1: Fundamentals of Product Analytics",
      duration: "Week 1",
      topics: ["Data-driven vs Data-informed", "The Analytics Maturity Model", "Setting up your data tracking plan"],
      outcomes: ["Create a tracking plan", "Understand data strategy"]
    },
    {
      title: "Module 2: Key Metrics & North Star Frameworks",
      duration: "Week 2",
      topics: ["Defining North Star Metrics", "Input vs Output Metrics", "LTV, CAC, and Unit Economics"],
      outcomes: ["Define success metrics", "Map business goals to product metrics"]
    },
    {
      title: "Module 3: The Data Stack - Mixpanel & Amplitude",
      duration: "Week 3",
      topics: ["Event taxonomy design", "Building funnels and segmentation", "User path analysis"],
      outcomes: ["Master analytics tools", "Visualize user journeys"]
    },
    {
      title: "Module 4: SQL for Product Managers",
      duration: "Week 4",
      topics: ["Basic queries (SELECT, FROM, WHERE)", "Joins and Aggregations", "Analyzing raw data without dashboards"],
      outcomes: ["Write SQL queries", "Extract insights independently"]
    },
    {
      title: "Module 5: A/B Testing & Experimentation",
      duration: "Week 5",
      topics: ["Hypothesis generation", "Sample size & statistical significance", "Analyzing experiment results"],
      outcomes: ["Run A/B tests", "Avoid common testing pitfalls"]
    },
    {
      title: "Module 6: Retention & Engagement Strategies",
      duration: "Week 6",
      topics: ["Cohort Analysis deep dive", "Activation metrics", "The Retention Lifecycle Framework"],
      outcomes: ["Improve user retention", "Analyze churn"]
    },
    {
      title: "Module 7: Growth Loops & Virality",
      duration: "Week 7",
      topics: ["Acquisition loops vs Funnels", "Viral coefficient (K-factor)", "Building product-led growth (PLG) motions"],
      outcomes: ["Design growth loops", "Viral mechanics"]
    },
    {
      title: "Module 8: Capstone Project - Growth Audit",
      duration: "Week 8",
      topics: ["Full product growth audit", "Identifying bottlenecks", "Proposing data-backed solutions", "Final presentation"],
      outcomes: ["Portfolio-ready growth audit", "Real-world experience"]
    }
  ]

  const mentors = [
    {
      name: "Ankit Jain",
      role: "Growth Lead @ Swiggy",
      experience: "8+ Years Exp",
      image: "https://ui-avatars.com/api/?name=Ankit+Jain&background=random",
      linkedin: "#"
    },
    {
      name: "Sneha Gupta",
      role: "Group PM (Data) @ Uber",
      experience: "10+ Years Exp",
      image: "https://ui-avatars.com/api/?name=Sneha+Gupta&background=random",
      linkedin: "#"
    }
  ]

  const testimonials = [
    {
      name: "Rohan Das",
      role: "Product Analyst @ Zomato",
      quote: "I used to be scared of SQL and data. This course made it so intuitive. I now run my own queries and build dashboards daily.",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Rohan+Das&background=random"
    },
    {
      name: "Meera K",
      role: "Growth PM @ CRED",
      quote: "The module on Growth Loops completely changed how I look at user acquisition. Highly recommended for any PM wanting to specialize.",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Meera+K&background=random"
    },
    {
      name: "Arjun Singh",
      role: "Founder @ TechStart",
      quote: "Helped us set up our entire analytics stack from scratch. The ROI on this course has been 100x for our startup.",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Arjun+Singh&background=random"
    }
  ]

  const projects = [
    {
      title: "Tracking Plan",
      description: "Design a comprehensive event tracking plan and taxonomy for a new feature launch.",
      icon: <Database className="w-7 h-7" strokeWidth={2.5} />,
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      title: "A/B Test Design",
      description: "Formulate a hypothesis, calculate sample size, and design a rigorous experiment.",
      icon: <PieChart className="w-7 h-7" strokeWidth={2.5} />,
      color: "text-purple-500",
      bg: "bg-purple-50"
    },
    {
      title: "Growth Audit",
      description: "Conduct a full funnel and retention audit of a product and propose optimization strategies.",
      icon: <TrendingUp className="w-7 h-7" strokeWidth={2.5} />,
      color: "text-green-500",
      bg: "bg-green-50"
    }
  ]

  const faqs = [
    {
      question: "Do I need to be good at math/statistics?",
      answer: "Basic comfort with numbers helps, but we cover all necessary statistical concepts (like significance) from scratch in a practical way."
    },
    {
      question: "Will I learn SQL?",
      answer: "Yes! We have a dedicated module for SQL where you'll learn to write queries to extract and analyze data independently."
    },
    {
      question: "What tools will we use?",
      answer: "We focus on industry-standard tools like Mixpanel, Amplitude, and SQL. Concepts are transferrable to any tool."
    },
    {
      question: "What is the background of the mentors?",
      answer: "Our mentors are Growth Leads and Data PMs from top product companies like Uber, Swiggy, and Microsoft."
    }
  ]

  return (
    <main className="min-h-screen bg-brand-off font-sans">
      <HeroWithFormCompact
        title="Master Product Analytics & Growth"
        subtitle="Stop guessing. Start measuring. Learn to drive growth, retain users, and build data-driven products using Mixpanel, SQL, and Experimentation."
        stats={heroStats}
        formId="xvzzzqdg"
      />

      <BatchSchedule batches={batches} />

      <div id="benefits">
        <BenefitsGrid
          title="Why Specialize in Growth?"
          benefits={benefits}
        />
      </div>

      <PortfolioShowcase
        title="Build a Growth Portfolio"
        subtitle="Prove your ability to move metrics with tangible projects."
        projects={projects}
      />

      <section id="curriculum" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-[#1a365d]">Analytics & Growth Curriculum</h2>
            {/* Updated text to match current Analytics program duration if needed, sticking to generic 8 Weeks for consistency with Hero if applicable, or keeping as is */}
            <p className="text-gray-500 mt-2">8 Weeks • Live Online • Project-Based</p>
          </div>
          <button className="mt-4 md:mt-0 flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-xl font-semibold transition-colors">
            <Download className="w-5 h-5" />
            Download Curriculum PDF
          </button>
        </div>

        {/* Week-wise Timeline (Analytics Specific) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { title: "Analytics Foundations", weeks: "Week 1-2" },
            { title: "Metrics & Data Stack", weeks: "Week 3-4" },
            { title: "SQL & Experiments", weeks: "Week 5-6" },
            { title: "Retention & Growth", weeks: "Week 7-8" }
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
        <Mentors
          title="Learn from Growth Leaders"
          subtitle="Mentorship from experts who have scaled products to millions of users."
          mentors={mentors}
        />
      </div>

      <div id="testimonials">
        <Testimonials
          title="What Our Learners Say"
          testimonials={testimonials}
        />
      </div>

      <CareerServices />

      <div id="faq">
        <FAQ faqs={faqs} />
      </div>

      <FinalCTA
        title="Ready to Accelerate Your Career?"
        subtitle="Master the skills that every high-growth company is hiring for."
      />
    </main>
  )
}

export default ProductAnalytics
