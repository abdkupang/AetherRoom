'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Armchair, ArrowRight } from 'lucide-react';

export default function PrivacyPage() {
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
          <h1 className="font-serif text-4xl text-foreground mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground mb-12 text-sm">Last updated: January 1, 2026</p>

          {[
            { title: '1. Information We Collect', body: 'We collect information you provide directly, such as your name and email address when registering, room designs you create, and usage data such as features used and pages visited.' },
            { title: '2. How We Use Your Information', body: 'We use your information to provide and improve the AetherRoom service, personalize your experience, send important updates, and power AI design recommendations tailored to your preferences.' },
            { title: '3. Data Storage & Security', body: 'Your data is stored on secure servers. We use industry-standard encryption and security practices. Room designs are stored securely and only accessible by you and collaborators you invite.' },
            { title: '4. Third-Party Services', body: 'We use trusted third-party services for hosting, analytics, and AI processing. These partners are bound by strict data processing agreements and may not use your data for their own purposes.' },
            { title: '5. Cookies', body: 'We use essential cookies to keep you logged in and remember your preferences. We do not use advertising or tracking cookies. You can control cookie settings in your browser.' },
            { title: '6. Your Rights', body: 'You have the right to access, correct, or delete your personal data at any time. You can export your room designs or request account deletion through the Settings page.' },
            { title: '7. Data Retention', body: 'We retain your account data as long as your account is active. If you delete your account, we will delete your personal data within 30 days, except where required by law.' },
            { title: '8. Contact Us', body: 'For privacy-related questions or to exercise your rights, contact our Data Protection team at privacy@aetherroom.com.' },
          ].map((section) => (
            <div key={section.title} className="mb-8 pb-8 border-b border-border last:border-0">
              <h2 className="font-serif text-xl text-foreground mb-3">{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed font-light">{section.body}</p>
            </div>
          ))}
        </motion.div>

        <div className="mt-12 flex items-center gap-4">
          <Link href="/terms" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            Terms of Service <ArrowRight size={14} />
          </Link>
          <Link href="/register" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-primary/90 transition-colors">
            Get Started Free
          </Link>
        </div>
      </div>
    </div>
  );
}
