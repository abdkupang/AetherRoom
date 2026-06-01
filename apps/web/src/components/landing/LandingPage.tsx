'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Layers,
  Move,
  Star,
  Lightbulb,
  Brain,
  Play,
  Armchair,
  Menu,
  X
} from 'lucide-react';

// Animated counter
function Counter({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// Feature card
function FeatureCard({
  icon: Icon,
  title,
  description,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col p-8 bg-white/50 backdrop-blur-sm border border-stone-200/60 rounded-sm transition-all duration-500 hover:bg-white hover:shadow-xl hover:shadow-stone-200/50"
    >
      <div className="mb-6 inline-flex rounded-full bg-stone-100 p-4 text-stone-600 transition-colors group-hover:bg-stone-800 group-hover:text-stone-50">
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-2xl text-stone-800 mb-3">{title}</h3>
      <p className="text-stone-500 leading-relaxed font-light">{description}</p>
    </motion.div>
  );
}

// Testimonial card
function TestimonialCard({ name, role, text, rating }: { name: string; role: string; text: string; rating: number }) {
  return (
    <div className="bg-white p-8 border border-stone-200 rounded-sm flex flex-col gap-6 shadow-sm">
      <div className="flex gap-1.5">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-stone-300 text-stone-300" />
        ))}
      </div>
      <p className="text-lg text-stone-600 leading-relaxed font-serif italic">"{text}"</p>
      <div className="mt-auto pt-4 border-t border-stone-100">
        <p className="text-sm font-semibold text-stone-900 tracking-wide uppercase">{name}</p>
        <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest">{role}</p>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const features = [
    { icon: Move, title: 'Precision Planning', description: 'Arrange your spaces with exact measurements and intuitive drag-and-drop tools.' },
    { icon: Brain, title: 'AI Curation', description: 'Let our intelligence engine suggest layouts and palettes based on your unique tastes.' },
    { icon: Layers, title: 'Material Library', description: 'Access thousands of high-end textures, woods, metals, and fabrics for your surfaces.' },
    { icon: Lightbulb, title: 'Natural Lighting', description: 'Simulate sun paths and artificial ambient light for true-to-life atmosphere.' },
  ];

  const testimonials = [
    { name: 'Sasha M.', role: 'Interior Architect', text: 'AetherRoom brings an editorial quality to our presentations. The AI assists without overpowering the creative vision.', rating: 5 },
    { name: 'David K.', role: 'Property Developer', text: 'Elegant, precise, and remarkably easy to use. It has completely elevated how we stage our properties.', rating: 5 },
    { name: 'Lena R.', role: 'Design Enthusiast', text: 'The interface is as beautiful as the rooms it helps create. A truly premium experience from start to finish.', rating: 5 },
  ];

  return (
    <div className="relative bg-[#FAFAFA] text-stone-900 min-h-screen font-sans overflow-x-hidden selection:bg-stone-200">
      
      {/* Nav */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-24 py-6 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-stone-200/50"
      >
        <div className="flex items-center gap-3">
          <Armchair size={24} strokeWidth={1.5} className="text-stone-800" />
          <span className="font-serif text-2xl font-medium tracking-tight">AetherRoom</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {['Studio', 'Gallery', 'Collections', 'Journal'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm tracking-wide text-stone-500 hover:text-stone-900 transition-colors duration-300">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/login" className="text-sm font-medium tracking-wide text-stone-600 hover:text-stone-900 transition-all duration-300">
            Sign In
          </Link>
          <Link href="/register" className="rounded-sm px-6 py-2.5 text-sm font-medium tracking-wide bg-stone-900 hover:bg-stone-800 text-white transition-all duration-300">
            Start Designing
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-stone-600 hover:text-stone-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile Nav Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAFAFA] pt-24 px-6 flex flex-col gap-6 md:hidden">
          <div className="flex flex-col gap-6 text-lg border-b border-stone-200 pb-6">
            {['Studio', 'Gallery', 'Collections', 'Journal'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-2xl tracking-wide text-stone-800"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <Link 
              href="/login" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center py-3 text-stone-600 font-medium tracking-wide border border-stone-200 rounded-sm"
            >
              Sign In
            </Link>
            <Link 
              href="/register" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center py-3 bg-stone-900 text-white font-medium tracking-wide rounded-sm"
            >
              Start Designing
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-20 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-5xl z-10"
        >
          <span className="block text-sm uppercase tracking-[0.3em] text-stone-500 mb-8">Elevated Interior Architecture</span>
          <h1 className="font-serif text-6xl md:text-8xl text-stone-900 leading-[1.1] mb-8">
            The Art of Space, <br />
            <span className="italic text-stone-500">Perfected by AI.</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-500 font-light max-w-2xl mx-auto leading-relaxed mb-12">
            Curate, visualize, and refine your interiors with an intelligent platform built for those who appreciate exceptional design.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/register"
              className="flex items-center gap-3 bg-stone-900 text-white px-8 py-4 rounded-sm text-sm font-medium tracking-wide hover:bg-stone-800 transition-colors"
            >
              Enter the Studio
              <ArrowRight size={16} />
            </Link>
            <button className="flex items-center gap-3 text-stone-600 hover:text-stone-900 px-8 py-4 text-sm font-medium tracking-wide transition-colors">
              <Play size={16} strokeWidth={1.5} />
              View Gallery
            </button>
          </div>
        </motion.div>

        {/* Hero Image / Canvas Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-20 w-full max-w-5xl aspect-[16/9] bg-stone-100/50 border border-stone-200 p-4 rounded-sm shadow-2xl shadow-stone-200/50"
        >
           <div className="w-full h-full bg-stone-200/50 border border-stone-200/80 flex flex-col items-center justify-center text-stone-400">
              <Armchair size={48} strokeWidth={1} className="mb-4 opacity-50" />
              <p className="font-serif text-xl italic">Your Canvas Awaits</p>
           </div>
        </motion.div>
      </motion.section>

      {/* Philosophy / Features */}
      <section id="studio" className="py-32 px-6 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-serif text-5xl md:text-6xl text-stone-900 leading-tight mb-8">
                Form meets <br/><span className="italic text-stone-500">intelligence.</span>
              </h2>
              <p className="text-lg text-stone-500 font-light leading-relaxed mb-8">
                We believe that great design is a balance of intuition and precision. AetherRoom provides professional-grade architectural tools wrapped in an interface that feels as serene as the spaces you'll create.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-stone-900 font-medium border-b border-stone-900 pb-1 hover:text-stone-600 hover:border-stone-600 transition-colors uppercase tracking-widest text-xs">
                Discover Our Philosophy
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 gap-4"
            >
               <div className="aspect-[3/4] bg-stone-100 rounded-sm flex items-center justify-center text-stone-300">
                  <Armchair size={48} strokeWidth={0.5} />
               </div>
               <div className="aspect-[3/4] bg-stone-200 rounded-sm translate-y-8 flex items-center justify-center text-stone-400">
                  <Layers size={48} strokeWidth={0.5} />
               </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section className="py-32 px-6 lg:px-24 bg-stone-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20 max-w-3xl mx-auto"
          >
            <span className="text-xs uppercase tracking-widest text-stone-500 mb-6 flex items-center justify-center gap-2">
              <Brain size={14} /> Driven by AI
            </span>
            <h2 className="font-serif text-5xl text-stone-900 leading-tight mb-6">
              A curated intelligence.
            </h2>
            <p className="text-lg text-stone-500 font-light">
              Describe your vision, and let our bespoke AI model suggest harmonious layouts, refined color palettes, and timeless furniture pieces.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Spatial Flow', desc: 'Optimized furniture arrangements that respect architectural lines and natural light paths.' },
              { title: 'Harmonious Palettes', desc: 'Sophisticated color schemes drawn from natural elements and classical design theory.' },
              { title: 'Curated Pieces', desc: 'Intelligent suggestions for statement furniture that elevates the entire room.' }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 border border-stone-200/60 rounded-sm"
              >
                <h3 className="font-serif text-xl text-stone-800 mb-4">{item.title}</h3>
                <p className="text-stone-500 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-serif text-4xl text-stone-900">Voices of Design</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <TestimonialCard {...t} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 bg-stone-900 text-stone-50 text-center">
         <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-5xl md:text-7xl mb-8">Ready to curate?</h2>
            <p className="text-stone-400 text-lg md:text-xl font-light mb-12">
               Join a community of taste-makers and start designing your next masterpiece.
            </p>
            <Link
              href="/register"
              className="inline-block bg-white text-stone-900 px-10 py-5 rounded-sm text-sm font-medium tracking-widest uppercase hover:bg-stone-200 transition-colors"
            >
              Begin Your Journey
            </Link>
         </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-24 py-12 bg-stone-950 text-stone-400 border-t border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Armchair size={20} className="text-stone-500" />
            <span className="font-serif text-xl tracking-wide text-stone-300">AetherRoom</span>
          </div>
          <div className="flex gap-8 uppercase tracking-widest text-[10px] font-medium">
            {[
              { label: 'About', href: '/about' },
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms', href: '/terms' },
              { label: 'Contact', href: 'mailto:hello@aetherroom.com' },
            ].map((item) => (
              <a key={item.label} href={item.href} className="hover:text-stone-100 transition-colors">
                {item.label}
              </a>
            ))}
          </div>
          <p className="text-xs">© 2026 AetherRoom Studio.</p>
        </div>
      </footer>
    </div>
  );
}
