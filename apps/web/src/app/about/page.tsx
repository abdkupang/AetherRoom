'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Armchair, Layers, Brain, Move, Lightbulb } from 'lucide-react';

const values = [
  { icon: Layers, title: 'Precision by Design', desc: 'Every tool we build starts with a question: does this help someone create a better space? We obsess over precision because great rooms require it.' },
  { icon: Brain, title: 'Intelligence, Not Replacement', desc: 'Our AI is a thoughtful collaborator — it suggests, curates, and refines. The creative vision always belongs to the designer.' },
  { icon: Move, title: 'Freedom of Expression', desc: 'We believe design should feel effortless. AetherRoom removes friction so you can focus entirely on the art of space-making.' },
  { icon: Lightbulb, title: 'Light as a Material', desc: 'We treat lighting as a core design element, not an afterthought. Every space simulation includes natural and ambient light rendering.' },
];

const team = [
  { name: 'Aisha M.', role: 'Founder & Design Lead', initials: 'AM' },
  { name: 'Rafael S.', role: 'Head of AI', initials: 'RS' },
  { name: 'Yuki T.', role: 'Lead Engineer', initials: 'YT' },
  { name: 'Clara B.', role: 'Product Design', initials: 'CB' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-stone-900">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-24 py-6 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-stone-200/50">
        <Link href="/" className="flex items-center gap-3">
          <Armchair size={22} strokeWidth={1.5} className="text-stone-800" />
          <span className="font-serif text-2xl font-medium tracking-tight">AetherRoom</span>
        </Link>
        <Link href="/register" className="rounded-sm px-6 py-2.5 text-sm font-medium tracking-wide bg-stone-900 hover:bg-stone-800 text-white transition-all duration-300">
          Start Designing
        </Link>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 lg:px-24 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="text-xs uppercase tracking-[0.3em] text-stone-500 mb-6 block">Our Story</span>
          <h1 className="font-serif text-6xl md:text-7xl text-stone-900 leading-tight mb-8">
            We believe every space<br />
            <span className="italic text-stone-500">deserves intention.</span>
          </h1>
          <p className="text-xl text-stone-500 font-light leading-relaxed max-w-2xl">
            AetherRoom was born from a simple frustration: great interior design tools were either too complex for everyday people or too simple for serious designers. We built the middle ground — precise, beautiful, and intelligent.
          </p>
        </motion.div>
      </section>

      {/* Divider with stat */}
      <section className="py-16 px-6 lg:px-24 bg-stone-900 text-stone-50">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { value: '12,000+', label: 'Designers' },
            { value: '48,000+', label: 'Rooms Created' },
            { value: '4.9', label: 'App Rating' },
            { value: '2023', label: 'Founded' },
          ].map(s => (
            <div key={s.label}>
              <p className="font-serif text-4xl md:text-5xl font-light mb-2">{s.value}</p>
              <p className="text-xs uppercase tracking-widest text-stone-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-6 lg:px-24 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-stone-500 mb-4 block">Our Philosophy</span>
            <h2 className="font-serif text-4xl text-stone-900">What drives every decision we make.</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-stone-200 rounded-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-5 inline-flex rounded-full bg-stone-100 p-3 text-stone-700">
                  <v.icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl text-stone-900 mb-3">{v.title}</h3>
                <p className="text-stone-500 font-light leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 lg:px-24 bg-stone-50">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-16 text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-stone-500 mb-4 block">The Team</span>
            <h2 className="font-serif text-4xl text-stone-900">Built by people who love design.</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-serif text-xl mx-auto mb-4">
                  {member.initials}
                </div>
                <p className="font-serif text-lg text-stone-900">{member.name}</p>
                <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-stone-900 text-stone-50 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-5xl mb-6">Ready to begin?</h2>
          <p className="text-stone-400 font-light mb-10">Join thousands of designers creating spaces they love.</p>
          <Link
            href="/register"
            className="inline-flex items-center gap-3 bg-white text-stone-900 px-8 py-4 rounded-sm text-sm font-medium tracking-widest uppercase hover:bg-stone-100 transition-colors"
          >
            Start for Free
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-24 py-10 bg-stone-950 text-stone-500 border-t border-stone-800">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Armchair size={18} className="text-stone-600" />
            <span className="font-serif text-lg text-stone-400">AetherRoom</span>
          </div>
          <div className="flex gap-8 uppercase tracking-widest text-[10px]">
            {['Privacy', 'Terms', 'Contact'].map(item => (
              <a key={item} href="#" className="hover:text-stone-300 transition-colors">{item}</a>
            ))}
          </div>
          <p className="text-xs">© 2026 AetherRoom Studio.</p>
        </div>
      </footer>
    </div>
  );
}
