import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  Mail, 
  User, 
  Calendar, 
  Clock, 
  BookOpen, 
  Award, 
  Terminal, 
  AlertTriangle,
  X,
  Play
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types
interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  courseFocus: string;
  timestamp: string;
}

interface CareerImpact {
  title: string;
  riskScore: number; // 0 to 100
  riskLevel: "High Risk" | "Medium Risk" | "High Opportunity";
  impactDescription: string;
  essentialSkill: string;
  recommendedCourse: string;
}

// Data
const CAREERS: Record<string, CareerImpact> = {
  developer: {
    title: "Software Engineers & IT Professionals",
    riskScore: 78,
    riskLevel: "High Opportunity",
    impactDescription: "AI is writing up to 40% of standard boilerplate code. Developers who don't leverage AI coding copilots are being bypassed in speed and efficiency by those who do.",
    essentialSkill: "AI-assisted debugging & multi-agent architecture integration",
    recommendedCourse: "AI-Powered Creativity & Coding"
  },
  marketer: {
    title: "Marketing & Content Creators",
    riskScore: 85,
    riskLevel: "High Risk",
    impactDescription: "Generative copywriting, translation, and image asset generation can be done in seconds. Creators must shift to high-level strategic direction and dynamic AI tool orchestration.",
    essentialSkill: "Multi-modal campaign generation & brand voice tuning",
    recommendedCourse: "Generative AI Foundations"
  },
  finance: {
    title: "Finance & Accounting",
    riskScore: 65,
    riskLevel: "Medium Risk",
    impactDescription: "Automated analysis of statements and smart data ingestion tools are eliminating manual auditing workflows. Understanding how to query models with secure enterprise data is key.",
    essentialSkill: "Secure custom-GPT development & structured outputs",
    recommendedCourse: "Workflow Automation & Agents"
  },
  operations: {
    title: "Business Operations & Project Managers",
    riskScore: 70,
    riskLevel: "Medium Risk",
    impactDescription: "Meeting transcript summaries, dynamic action item generation, and scheduling are fully autonomous. The competitive edge is knowing how to construct end-to-end automated workflows.",
    essentialSkill: "Agentic tool pipelines & Zapier/AI integrations",
    recommendedCourse: "Workflow Automation & Agents"
  },
  educator: {
    title: "Educators & Trainers",
    riskScore: 45,
    riskLevel: "High Opportunity",
    impactDescription: "AI offers ultra-personalized tutoring at scale. Teachers who learn to integrate custom AI study-guides and grade assistants will double their classroom's performance and output.",
    essentialSkill: "Interactive content generation & custom model prompts",
    recommendedCourse: "Next-Level Prompt Engineering"
  }
};

const COURSES = [
  {
    title: "Generative AI Foundations",
    duration: "4 weeks (8 hours)",
    description: "Learn to navigate modern LLMs (ChatGPT, Claude, Gemini). Understand the mechanics, limitations, and key use-cases to unlock immediate 2x productivity.",
    features: ["Model comparisons & parameters", "Mitigating hallucination", "Privacy & security boundaries"],
    icon: Sparkles,
    color: "from-blue-500/10 to-indigo-500/10 text-indigo-400 border-indigo-950/30"
  },
  {
    title: "Next-Level Prompt Engineering",
    duration: "4 weeks (8 hours)",
    description: "Move past basic questions. Master advanced prompting techniques like Chain-of-Thought, Few-Shot guidance, and structured system instructions.",
    features: ["System prompt architecture", "Output formatting (JSON, Markdown)", "Interactive simulator prompts"],
    icon: Terminal,
    color: "from-purple-500/10 to-pink-500/10 text-purple-400 border-purple-950/30"
  },
  {
    title: "Workflow Automation & Agents",
    duration: "6 weeks (12 hours)",
    description: "Connect AI directly to your everyday apps. Learn to build autonomous agents that read emails, query databases, and write custom reports.",
    features: ["Zapier & Make integrations", "Building custom AI agents", "Multi-step automated pipelines"],
    icon: Cpu,
    color: "from-emerald-500/10 to-teal-500/10 text-emerald-400 border-emerald-950/30"
  },
  {
    title: "AI-Powered Coding & Creativity",
    duration: "6 weeks (12 hours)",
    description: "No code background required. Utilize AI coding editors and generative image tools to launch full-stack concepts and digital assets in days.",
    features: ["V0, Cursor, and Replit templates", "Midjourney & vector UI generation", "Rapid prototype deployment"],
    icon: Layers,
    color: "from-amber-500/10 to-orange-500/10 text-amber-400 border-amber-950/30"
  }
];

const FAQS = [
  {
    question: "Do I need any previous programming or technical experience?",
    answer: "Absolutely not. Our courses are structured starting with fundamental concepts. In fact, modern AI allows you to perform highly technical tasks (like building apps and automated workflows) using natural plain English."
  },
  {
    question: "How are the online lessons conducted?",
    answer: "All lessons are held via live, 1-on-1 virtual workspaces where you share your screen and work directly with an expert AI coach. This ensures you get tailored training targeting your specific career goals and daily tasks."
  },
  {
    question: "What tools will I learn to use?",
    answer: "You will master the industry-leading suites: OpenAI's ChatGPT, Anthropic's Claude, Google's Gemini, Cursor for development, Zapier/Make for automations, and Midjourney for visual assets."
  },
  {
    question: "Is there support available outside of scheduled class times?",
    answer: "Yes! Every enrolled student gets access to our premium private Discord workspace, where you can ask questions, share prompt results, and collaborate with coaches and fellow professionals 24/7."
  }
];

export default function App() {
  const [selectedCareer, setSelectedCareer] = useState<string>("developer");
  const [bookings, setBookings] = useState<Booking[]>([]);
  
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [courseFocus, setCourseFocus] = useState("Generative AI Foundations");
  
  // UX State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Load Bookings
  useEffect(() => {
    const saved = localStorage.getItem("ai_training_bookings");
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading bookings", e);
      }
    }
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple Validation
    if (!name.trim() || !email.trim() || !phone.trim()) {
      showToast("Please fill in all the required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate Network Request with beautiful delay
    setTimeout(() => {
      const newBooking: Booking = {
        id: Math.random().toString(36).substring(2, 9),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        courseFocus,
        timestamp: new Date().toLocaleString(),
      };

      const updatedBookings = [newBooking, ...bookings];
      setBookings(updatedBookings);
      localStorage.setItem("ai_training_bookings", JSON.stringify(updatedBookings));

      setIsSubmitting(false);
      setSubmittedSuccessfully(true);
      showToast("Booking request registered successfully!");
      
      // Reset some fields but keep state for booking view
      setName("");
      setEmail("");
      setPhone("");
    }, 1500);
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem("ai_training_bookings", JSON.stringify(updated));
    showToast("Booking removed.");
  };

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] font-sans text-zinc-100 antialiased selection:bg-indigo-600 selection:text-white relative overflow-hidden">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl bg-zinc-900 px-4 py-3.5 text-sm font-medium text-zinc-100 shadow-2xl border border-zinc-800"
          >
            <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
            <span>{notification}</span>
            <button 
              onClick={() => setNotification(null)}
              className="ml-2 rounded-full p-1 text-zinc-500 hover:bg-zinc-800 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern Top Header */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#09090b]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-400 text-white shadow-md shadow-indigo-900/30">
              <Cpu className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              FutureProof<span className="text-indigo-400">.AI</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <button onClick={() => scrollToSection("features")} className="hover:text-white transition-colors cursor-pointer">Curriculum</button>
            <button onClick={() => scrollToSection("calculator")} className="hover:text-white transition-colors cursor-pointer">Risk Check</button>
            <button onClick={() => scrollToSection("faq")} className="hover:text-white transition-colors cursor-pointer">FAQs</button>
          </nav>

          <button
            onClick={() => scrollToSection("book")}
            className="inline-flex h-10 items-center justify-center rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:bg-indigo-500 transition-all active:scale-98 cursor-pointer"
          >
            Book a lesson
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-transparent py-16 sm:py-24 border-b border-white/5">
          {/* Ambient background decoration */}
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-900/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Left Column: Heading and copy */}
              <div className="lg:col-span-7 flex flex-col justify-center text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-semibold text-indigo-400 w-fit mb-6">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
                  Become Fully Future-Proof
                </div>
                
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
                  The AI Revolution is Here. <br />
                  <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
                    Will Your Career Survive?
                  </span>
                </h1>
                
                <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-2xl mb-8">
                  AI isn't going to replace you—but a professional who <strong>knows how to use AI</strong> will. Work 1-on-1 with expert coaches to automate tedious daily tasks, multiply your personal output, and lock in career security.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mb-8">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-indigo-400 mt-0.5 shrink-0" />
                    <span className="text-sm font-medium text-zinc-300">1-on-1 interactive lessons with live coaches</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-indigo-400 mt-0.5 shrink-0" />
                    <span className="text-sm font-medium text-zinc-300">Tailored to your industry & tools</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-indigo-400 mt-0.5 shrink-0" />
                    <span className="text-sm font-medium text-zinc-300">Zero coding experience required</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-indigo-400 mt-0.5 shrink-0" />
                    <span className="text-sm font-medium text-zinc-300">Lifetime community access group</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => scrollToSection("book")}
                    className="inline-flex h-12 items-center justify-center rounded-xl bg-indigo-600 px-6 font-semibold text-white shadow-[0_4px_20px_rgba(79,70,229,0.25)] hover:bg-indigo-500 hover:shadow-[0_4px_25px_rgba(79,70,229,0.35)] transition-all active:scale-98 cursor-pointer"
                  >
                    Get Scheduled Today
                  </button>
                  <button 
                    onClick={() => scrollToSection("calculator")}
                    className="inline-flex h-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 px-6 font-semibold text-zinc-300 hover:bg-zinc-800 transition-all active:scale-98 cursor-pointer"
                  >
                    Check Your AI Risk Score
                  </button>
                </div>
              </div>

              {/* Right Column: Hero interactive Form Card */}
              <div id="book" className="lg:col-span-5">
                <div className="relative rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
                  
                  {/* Active submission indicator */}
                  <AnimatePresence mode="wait">
                    {!submittedSuccessfully ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="mb-6">
                          <h3 className="font-display text-2xl font-bold text-white">
                            Book a lesson
                          </h3>
                          <p className="text-sm text-zinc-400 mt-1">
                            Save your spot for a tailored, premium 1-on-1 strategy session. No commitment.
                          </p>
                        </div>

                        <form onSubmit={handleBookingSubmit} className="space-y-4">
                          <div>
                            <label htmlFor="hero-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                              Full Name
                            </label>
                            <div className="relative">
                              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                                <User className="h-4.5 w-4.5" />
                              </span>
                              <input
                                id="hero-name"
                                type="text"
                                required
                                placeholder="Jane Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="block w-full rounded-xl border border-zinc-800 bg-zinc-950 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-500 focus:bg-zinc-950 focus:ring-1 focus:ring-indigo-500 focus:outline-hidden transition-all"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="hero-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                                Email Address
                              </label>
                              <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                                  <Mail className="h-4.5 w-4.5" />
                                </span>
                                <input
                                  id="hero-email"
                                  type="email"
                                  required
                                  placeholder="jane@example.com"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  className="block w-full rounded-xl border border-zinc-800 bg-zinc-950 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-500 focus:bg-zinc-950 focus:ring-1 focus:ring-indigo-500 focus:outline-hidden transition-all"
                                />
                              </div>
                            </div>

                            <div>
                              <label htmlFor="hero-phone" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                                Phone Number
                              </label>
                              <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                                  <Phone className="h-4.5 w-4.5" />
                                </span>
                                <input
                                  id="hero-phone"
                                  type="tel"
                                  required
                                  placeholder="(555) 019-2834"
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  className="block w-full rounded-xl border border-zinc-800 bg-zinc-950 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-500 focus:bg-zinc-950 focus:ring-1 focus:ring-indigo-500 focus:outline-hidden transition-all"
                                />
                              </div>
                            </div>
                          </div>

                          <div>
                            <label htmlFor="hero-course" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                              Choose a Lesson focus
                            </label>
                            <select
                              id="hero-course"
                              value={courseFocus}
                              onChange={(e) => setCourseFocus(e.target.value)}
                              className="block w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:bg-zinc-950 focus:ring-1 focus:ring-indigo-500 focus:outline-hidden transition-all"
                            >
                              {COURSES.map((c) => (
                                <option key={c.title} value={c.title} className="bg-[#09090b] text-white">
                                  {c.title}
                                </option>
                              ))}
                            </select>
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="relative flex w-full items-center justify-center rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(79,70,229,0.3)] hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600 transition-all disabled:opacity-85 active:scale-98 mt-2 cursor-pointer"
                          >
                            {isSubmitting ? (
                              <div className="flex items-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                <span>Securing Your Coach...</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span>Book a lesson</span>
                                <ArrowRight className="h-4 w-4" />
                              </div>
                            )}
                          </button>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-6"
                      >
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
                          <CheckCircle2 className="h-8 w-8" />
                        </div>
                        <h3 className="font-display text-2xl font-bold text-white">
                          Lesson Scheduled!
                        </h3>
                        <p className="text-sm text-zinc-400 mt-2 max-w-xs mx-auto">
                          We have registered your request for the <strong>{courseFocus}</strong> course focus. An AI tutor will email you within 2 hours.
                        </p>

                        <div className="mt-6 rounded-xl bg-zinc-950/80 p-4 text-left border border-zinc-800">
                          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                            <span>Your Lesson Ticket</span>
                            <span className="text-indigo-400 font-bold">Active</span>
                          </div>
                          <div className="space-y-1.5 text-sm text-zinc-300">
                            <div>Focus: <strong className="text-white">{courseFocus}</strong></div>
                            <div>Window: <strong className="text-white">Live 1-on-1 Consultation</strong></div>
                            <div>Queue Status: <strong className="text-indigo-400">Next Available Coach</strong></div>
                          </div>
                        </div>

                        <button
                          onClick={() => setSubmittedSuccessfully(false)}
                          className="mt-6 inline-flex text-xs font-semibold text-indigo-400 hover:text-indigo-350 underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          Book another session
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Interactive Risk Assessment Widget */}
        <section id="calculator" className="py-20 sm:py-28 bg-[#09090b]/40 border-b border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(35rem_35rem_at_bottom_left,rgba(99,102,241,0.08),transparent)] opacity-40 pointer-events-none" />
          <div className="absolute top-12 right-12 w-64 h-64 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Interactive Assessment</span>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl text-white mt-3">
                How Will AI Impact Your Profession?
              </h2>
              <p className="text-zinc-400 mt-4 text-base sm:text-lg">
                The demand for skills is shifting at an unprecedented speed. Choose your career field below to discover the automation potential, primary opportunities, and critical tools to remain resilient.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column: Selector Buttons */}
              <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
                <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-2 block">
                  Select Your Current Role:
                </span>
                {Object.entries(CAREERS).map(([key, value]) => {
                  const isSelected = selectedCareer === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedCareer(key)}
                      className={`flex items-center justify-between px-5 py-4 rounded-xl text-left border transition-all text-sm font-semibold outline-hidden cursor-pointer ${
                        isSelected 
                          ? "bg-indigo-600 border-indigo-500 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)] translate-x-1" 
                          : "bg-zinc-900/40 border-zinc-800/80 text-zinc-400 hover:bg-zinc-850 hover:text-white"
                      }`}
                    >
                      <span>{value.title.split(" & ")[0]}</span>
                      <div className="flex items-center gap-2 text-xs">
                        {isSelected && (
                          <motion.div layoutId="activeIndicator" className="h-2 w-2 rounded-full bg-white" />
                        )}
                        <ArrowRight className="h-4 w-4 opacity-50" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Beautiful Dynamic Assessment output */}
              <div className="lg:col-span-7">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between backdrop-blur-xs">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedCareer}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      {/* Career Title & Badge */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
                        <div>
                          <span className="text-xs text-indigo-400 font-medium">Selected Industry</span>
                          <h4 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                            {CAREERS[selectedCareer].title}
                          </h4>
                        </div>
                        <div className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-center shrink-0 w-fit ${
                          CAREERS[selectedCareer].riskLevel === "High Risk" 
                            ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" 
                            : CAREERS[selectedCareer].riskLevel === "Medium Risk"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        }`}>
                          {CAREERS[selectedCareer].riskLevel}
                        </div>
                      </div>

                      {/* Risk Meter Visual Bar */}
                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-2 text-zinc-400">
                          <span>AI Core Disruption Risk</span>
                          <span className="text-white">{CAREERS[selectedCareer].riskScore}% Impact Potential</span>
                        </div>
                        <div className="h-2.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${CAREERS[selectedCareer].riskScore}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`h-full rounded-full ${
                              CAREERS[selectedCareer].riskLevel === "High Risk" 
                                ? "bg-gradient-to-r from-rose-500 to-pink-500" 
                                : CAREERS[selectedCareer].riskLevel === "Medium Risk"
                                ? "bg-gradient-to-r from-amber-500 to-orange-500"
                                : "bg-gradient-to-r from-indigo-500 to-emerald-500"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Text Description */}
                      <div className="space-y-4">
                        <div className="flex gap-3">
                          <AlertTriangle className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                            {CAREERS[selectedCareer].impactDescription}
                          </p>
                        </div>

                        <div className="rounded-xl bg-indigo-600/10 border border-indigo-500/20 p-4">
                          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-1">
                            Critical Leverage Skill Needed
                          </span>
                          <p className="text-sm text-zinc-200 font-semibold">
                            {CAREERS[selectedCareer].essentialSkill}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Booking Link Recommendation */}
                  <div className="mt-8 border-t border-zinc-800 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-zinc-500 block">Recommended Focus Area</span>
                      <span className="text-sm font-semibold text-white">
                        {CAREERS[selectedCareer].recommendedCourse}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setCourseFocus(CAREERS[selectedCareer].recommendedCourse);
                        scrollToSection("book");
                      }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white shadow-[0_4px_15px_rgba(79,70,229,0.25)] hover:shadow-[0_4px_20px_rgba(79,70,229,0.35)] transition-all active:scale-97 cursor-pointer"
                    >
                      <span>Study This Topic</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Course Curriculum Showcase */}
        <section id="features" className="py-20 sm:py-28 bg-[#09090b] border-b border-white/5 relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">The Curriculum</span>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl text-white mt-3">
                Practical, Expert-Guided AI Training Modules
              </h2>
              <p className="text-zinc-400 mt-4 text-base sm:text-lg">
                We focus 100% on actual real-world application. No high-level theories—you will build working workflows, launch pages, and customize templates starting on day one.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {COURSES.map((course, idx) => {
                const IconComponent = course.icon;
                return (
                  <div 
                    key={course.title}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8 hover:border-indigo-500/30 hover:bg-zinc-900/80 hover:shadow-2xl hover:shadow-indigo-950/10 transition-all group"
                  >
                    <div>
                      <div className={`inline-flex p-3 rounded-xl border mb-6 ${course.color}`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                          {course.title}
                        </h3>
                        <span className="text-xs font-semibold text-zinc-400 bg-zinc-950 border border-zinc-800 px-2.5 py-1 rounded-full whitespace-nowrap">
                          {course.duration}
                        </span>
                      </div>

                      <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                        {course.description}
                      </p>

                      <ul className="space-y-2.5">
                        {course.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2.5 text-xs font-medium text-zinc-300">
                            <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-zinc-800/80">
                      <button
                        onClick={() => {
                          setCourseFocus(course.title);
                          scrollToSection("book");
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-wider group-hover:translate-x-0.5 transition-transform cursor-pointer"
                      >
                        <span>Select this topic & book lesson</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Active Bookings Logs Section (Visual persistence validation) */}
        {bookings.length > 0 && (
          <section className="py-12 bg-[#09090b] border-b border-white/5">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 sm:p-8 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h4 className="font-display text-lg font-bold text-white">
                      Your Scheduled consultations ({bookings.length})
                    </h4>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      These sessions have been registered in your local browser cache for your convenience.
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      localStorage.removeItem("ai_training_bookings");
                      setBookings([]);
                      showToast("All consultation sessions cleared.");
                    }}
                    className="text-xs font-medium text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    Clear History
                  </button>
                </div>

                <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
                  <AnimatePresence>
                    {bookings.map((b) => (
                      <motion.div
                        key={b.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="rounded-xl bg-zinc-950/60 border border-zinc-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-400 shrink-0">
                            <Clock className="h-4.5 w-4.5 animate-pulse" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white">{b.name}</div>
                            <div className="text-xs text-zinc-400 mt-0.5">{b.email} • {b.phone}</div>
                            <div className="mt-1.5 inline-flex items-center gap-1 rounded bg-indigo-600/15 border border-indigo-500/20 px-2 py-0.5 text-3xs font-medium text-indigo-300">
                              <BookOpen className="h-3 w-3 text-indigo-400" />
                              <span>{b.courseFocus}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 self-end sm:self-center">
                          <span className="text-3xs text-zinc-500 font-mono hidden sm:block">{b.timestamp}</span>
                          <button
                            onClick={() => deleteBooking(b.id)}
                            className="text-xs text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                            aria-label="Remove reservation"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* FAQ Section */}
        <section id="faq" className="py-20 sm:py-28 bg-[#09090b] border-b border-white/5">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Got Questions?</span>
              <h2 className="font-display text-3xl font-extrabold text-white mt-3">
                Frequently Asked Questions
              </h2>
              <p className="text-zinc-400 mt-4 text-sm sm:text-base">
                Everything you need to know about starting your online AI skill development journey.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div 
                    key={index}
                    className="border border-zinc-800 rounded-xl overflow-hidden transition-all bg-zinc-900/30 hover:bg-zinc-900/50 hover:border-zinc-700/50"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-white hover:text-indigo-400 transition-all outline-hidden cursor-pointer"
                    >
                      <span className="text-sm sm:text-base">{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-indigo-400 shrink-0 ml-4" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-zinc-500 shrink-0 ml-4" />
                      )}
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-6 pb-6 text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/50 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Lead Capture Banner Section at Bottom */}
        <section className="py-16 sm:py-24 bg-gradient-to-b from-[#09090b] via-indigo-950/30 to-zinc-950 text-white border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(99,102,241,0.08),transparent)] pointer-events-none" />
          
          <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10 text-center">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl text-white">
              Secure Your Leverage in the Age of AI
            </h2>
            <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Don't wait for your team or workflow to become legacy. Book a customized 1-on-1 strategy call with our industry practitioners.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection("book")}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-indigo-600 px-8 font-semibold text-white shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:bg-indigo-500 hover:shadow-[0_0_25px_rgba(79,70,229,0.4)] transition-all active:scale-98 cursor-pointer"
              >
                Book a lesson
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="inline-flex h-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 px-8 font-semibold text-zinc-300 hover:bg-zinc-850 transition-all active:scale-98 cursor-pointer"
              >
                View Courses
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-10 border-t border-zinc-800 text-zinc-500 text-xs font-semibold">
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-indigo-400" />
                <span>100% Secure Sign-Up</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Award className="h-4.5 w-4.5 text-indigo-400" />
                <span>Top-Tier Expert Tutors</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="h-4.5 w-4.5 text-indigo-400" />
                <span>No Commitment Necessary</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-500 py-12 border-t border-zinc-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
              <Cpu className="h-4 w-4" />
            </div>
            <span className="font-display font-bold text-zinc-300">
              FutureProof<span className="text-indigo-400">.AI</span>
            </span>
          </div>

          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} FutureProof.AI. All rights reserved. Helping you become irreplaceable.
          </p>
        </div>
      </footer>
    </div>
  );
}
