'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Armchair, ArrowRight } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="px-6 lg:px-24 py-6 border-b border-border flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Armchair size={22} strokeWidth={1.5} className="text-foreground" />
          <span className="font-serif text-xl font-medium">AetherRoom</span>
        </Link>
        <Link href="/register" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          Sign Up Free
        </Link>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">Legal</span>
          <h1 className="font-serif text-4xl text-foreground mb-2">Terms of Service</h1>
          <p className="text-muted-foreground mb-12 text-sm">Last updated: January 1, 2026</p>

          {[
            { title: '1. Acceptance of Terms', body: 'By accessing and using AetherRoom, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.' },
            { title: '2. Use of Service', body: 'AetherRoom grants you a non-exclusive, non-transferable license to use the platform for personal and commercial interior design purposes. You agree not to misuse, reverse-engineer, or redistribute any part of the service.' },
            { title: '3. User Content', body: 'You retain ownership of all room designs and content you create on AetherRoom. By saving or sharing content, you grant us a limited license to display and process that content to provide the service.' },
            { title: '4. AI Features', body: 'Our AI-powered features are provided as design assistance tools. AI suggestions are generated automatically and AetherRoom makes no guarantee regarding the accuracy or suitability of AI recommendations.' },
            { title: '5. Privacy', body: 'Your use of AetherRoom is also governed by our Privacy Policy, which is incorporated into these Terms by reference. We take your privacy seriously and handle your data responsibly.' },
            { title: '6. Limitation of Liability', body: 'AetherRoom is provided "as is" without warranties of any kind. We shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.' },
            { title: '7. Changes to Terms', body: 'We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.' },
            { title: '8. Contact', body: 'For questions about these terms, please contact us at legal@aetherroom.com.' },
          ].map((section) => (
            <div key={section.title} className="mb-8 pb-8 border-b border-border last:border-0">
              <h2 className="font-serif text-xl text-foreground mb-3">{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed font-light">{section.body}</p>
            </div>
          ))}
        </motion.div>

        <div className="mt-12 flex items-center gap-4">
          <Link href="/privacy" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            Privacy Policy <ArrowRight size={14} />
          </Link>
          <Link href="/register" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-primary/90 transition-colors">
            Get Started Free
          </Link>
        </div>
      </div>
    </div>
  );
}
