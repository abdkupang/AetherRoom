'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import {
  ArrowLeft, User, Bell, Palette, Shield, CreditCard,
  Moon, Sun, Save, Trash2, Camera, Check, LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

function SettingRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 border-b border-border last:border-0">
      <div className="flex-1">
        <p className="text-sm text-foreground font-medium">{label}</p>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn(
        'relative w-10 h-5 rounded-full transition-colors duration-200',
        checked ? 'bg-aether-600' : 'bg-secondary hover:bg-secondary/80'
      )}
    >
      <div className={cn('absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200', checked && 'translate-x-5')} />
    </button>
  );
}

export default function SettingsPage() {
  const { theme: currentTheme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: 'Demo User',
    email: 'demo@aetherroom.com',
    bio: 'Interior design enthusiast',
  });
  const [notifications, setNotifications] = useState({
    email: true,
    collaboration: true,
    aiSuggestions: false,
    weeklyDigest: true,
  });

  const handleSave = async () => {
    await new Promise((r) => setTimeout(r, 600));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border px-8 py-5 sticky top-0 z-40 bg-background/95 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} />
          </Link>
          <h1 className="font-serif text-2xl font-light text-foreground">Settings</h1>
          <div className="flex-1" />
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-4 py-2 text-sm font-medium transition-colors"
          >
            {saved ? <Check size={14} /> : <Save size={14} />}
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-48 flex-shrink-0">
            <nav className="space-y-1">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all text-left',
                    activeTab === id
                      ? 'bg-aether-600/20 text-aether-300 border border-aether-500/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  )}
                >
                  <Icon size={15} />
                  {label}
                </button>
              ))}
              <div className="pt-4">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all text-left">
                  <LogOut size={15} />
                  Sign Out
                </button>
              </div>
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-2xl p-6 border border-border"
            >
              {/* Profile */}
              {activeTab === 'profile' && (
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-6">Profile Settings</h2>
                  {/* Avatar */}
                  <div className="flex items-center gap-5 mb-8 pb-6 border-b border-border">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-aether-500 to-purple-600 flex items-center justify-center text-xl font-bold text-foreground">
                        D
                      </div>
                      <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-aether-600 rounded-lg flex items-center justify-center border-2 border-[#0f1117]">
                        <Camera size={10} className="text-foreground" />
                      </button>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Profile Photo</p>
                      <p className="text-xs text-muted-foreground mt-0.5">JPG, PNG or WebP. Max 2MB.</p>
                      <button className="mt-2 text-xs text-aether-400 hover:text-aether-300 transition-colors">Upload photo</button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-muted-foreground block mb-1.5">Full Name</label>
                        <input
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-aether-500/60 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground block mb-1.5">Email Address</label>
                        <input
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-aether-500/60 transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground block mb-1.5">Bio</label>
                      <textarea
                        value={form.bio}
                        onChange={(e) => setForm({ ...form, bio: e.target.value })}
                        rows={3}
                        className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-aether-500/60 transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Danger zone */}
                  <div className="mt-8 pt-6 border-t border-border">
                    <h3 className="text-sm font-medium text-red-400 mb-3">Danger Zone</h3>
                    <button className="flex items-center gap-2 text-sm text-red-400 border border-red-500/20 hover:border-red-500/50 hover:bg-red-500/10 rounded-xl px-4 py-2.5 transition-all">
                      <Trash2 size={14} />
                      Delete Account
                    </button>
                  </div>
                </div>
              )}

              {/* Appearance */}
              {activeTab === 'appearance' && (
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-6">Appearance</h2>
                  <SettingRow label="Theme" description="Choose your preferred color scheme">
                    <div className="flex items-center gap-2">
                      {[
                        { value: 'light', icon: Sun, label: 'Light' },
                        { value: 'dark', icon: Moon, label: 'Dark' },
                        { value: 'system', icon: Sun, label: 'System' },
                      ].map(({ value, icon: Icon, label }) => (
                        <button
                          key={value}
                          onClick={() => setTheme(value)}
                          className={cn(
                            'flex items-center gap-2 px-3 py-2 rounded-xl text-xs border transition-all',
                            currentTheme === value
                              ? 'bg-aether-600/30 border-aether-500/50 text-aether-300'
                              : 'border-border text-muted-foreground hover:text-foreground bg-surface/80 backdrop-blur-md shadow-sm border-border'
                          )}
                        >
                          <Icon size={12} />
                          {label}
                        </button>
                      ))}
                    </div>
                  </SettingRow>
                  <SettingRow label="Editor Grid" description="Show measurement grid in the room editor">
                    <Toggle checked={true} onChange={() => {}} />
                  </SettingRow>
                  <SettingRow label="Snap to Grid" description="Automatically align furniture to grid">
                    <Toggle checked={true} onChange={() => {}} />
                  </SettingRow>
                  <SettingRow label="Animations" description="Enable smooth transitions and animations">
                    <Toggle checked={true} onChange={() => {}} />
                  </SettingRow>
                  <SettingRow label="Compact Mode" description="Reduce spacing in the editor UI">
                    <Toggle checked={false} onChange={() => {}} />
                  </SettingRow>
                </div>
              )}

              {/* Notifications */}
              {activeTab === 'notifications' && (
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-6">Notifications</h2>
                  <SettingRow label="Email Notifications" description="Receive updates via email">
                    <Toggle checked={notifications.email} onChange={(v) => setNotifications({ ...notifications, email: v })} />
                  </SettingRow>
                  <SettingRow label="Collaboration Alerts" description="Get notified when someone joins your room">
                    <Toggle checked={notifications.collaboration} onChange={(v) => setNotifications({ ...notifications, collaboration: v })} />
                  </SettingRow>
                  <SettingRow label="AI Design Tips" description="Receive personalized design suggestions">
                    <Toggle checked={notifications.aiSuggestions} onChange={(v) => setNotifications({ ...notifications, aiSuggestions: v })} />
                  </SettingRow>
                  <SettingRow label="Weekly Design Digest" description="Get inspired with weekly curated content">
                    <Toggle checked={notifications.weeklyDigest} onChange={(v) => setNotifications({ ...notifications, weeklyDigest: v })} />
                  </SettingRow>
                </div>
              )}

              {/* Security */}
              {activeTab === 'security' && (
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-6">Security</h2>
                  <SettingRow label="Change Password" description="Update your account password">
                    <button className="text-xs text-aether-400 hover:text-aether-300 transition-colors border border-aether-500/30 hover:border-aether-500/60 rounded-xl px-3 py-2">
                      Change
                    </button>
                  </SettingRow>
                  <SettingRow label="Two-Factor Authentication" description="Add an extra layer of security">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-slate-500/20 text-muted-foreground px-2 py-1 rounded-full">Disabled</span>
                      <button className="text-xs text-aether-400 hover:text-aether-300 transition-colors">Enable</button>
                    </div>
                  </SettingRow>
                  <SettingRow label="Active Sessions" description="Manage devices logged into your account">
                    <button className="text-xs text-aether-400 hover:text-aether-300 transition-colors">View All</button>
                  </SettingRow>
                </div>
              )}

              {/* Billing */}
              {activeTab === 'billing' && (
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-6">Billing & Plan</h2>
                  <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-aether-900/30 to-purple-900/20 border border-aether-500/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-aether-300 uppercase tracking-wider mb-1">Current Plan</p>
                        <p className="font-serif text-2xl text-foreground font-light">Free</p>
                        <p className="text-xs text-muted-foreground mt-1">Unlimited personal use · No credit card needed</p>
                      </div>
                      <button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-4 py-2.5 text-sm font-medium transition-colors">
                        Upgrade to Pro
                      </button>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { feature: 'Room designs', free: 'Unlimited', pro: 'Unlimited' },
                      { feature: 'AI requests/month', free: '50', pro: 'Unlimited' },
                      { feature: 'Collaborators per room', free: '3', pro: 'Unlimited' },
                      { feature: 'Export formats', free: 'PNG only', pro: 'PNG, JPG, PDF' },
                      { feature: 'Priority support', free: '—', pro: 'Included' },
                    ].map(({ feature, free, pro }) => (
                      <div key={feature} className="flex items-center gap-4 py-2 border-b border-border last:border-0 text-sm">
                        <span className="flex-1 text-stone-600 dark:text-stone-300">{feature}</span>
                        <span className="w-20 text-center text-muted-foreground">{free}</span>
                        <span className="w-20 text-center text-aether-400 font-medium">{pro}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
