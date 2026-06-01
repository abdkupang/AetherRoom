'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft, Users, Plus, Search, Mail, Crown,
  Edit2, Eye, Trash2, Copy, Box, Clock,
  Wifi, WifiOff, Share2, Check, X, ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const MOCK_ROOMS = [
  { id: '1', name: 'Nordic Living Room', style: 'Scandinavian', members: [
    { id: '1', name: 'Sarah J.', role: 'OWNER', avatar: null, isOnline: true },
    { id: '2', name: 'Marcus T.', role: 'EDITOR', avatar: null, isOnline: true },
    { id: '3', name: 'Aria F.', role: 'VIEWER', avatar: null, isOnline: false },
  ], lastActivity: '2 min ago' },
  { id: '2', name: 'Home Office Setup', style: 'Industrial', members: [
    { id: '1', name: 'Sarah J.', role: 'OWNER', avatar: null, isOnline: true },
    { id: '4', name: 'Noah P.', role: 'EDITOR', avatar: null, isOnline: false },
  ], lastActivity: '1 hour ago' },
];

const PENDING_INVITES = [
  { id: '1', roomName: 'Japandi Master Bedroom', invitedBy: 'Yuki M.', role: 'EDITOR', receivedAt: '3 hours ago' },
  { id: '2', roomName: 'Coastal Kitchen', invitedBy: 'Lena R.', role: 'VIEWER', receivedAt: '1 day ago' },
];

const roleColors: Record<string, string> = {
  OWNER: 'text-yellow-400 bg-yellow-400/10',
  EDITOR: 'text-aether-400 bg-aether-400/10',
  VIEWER: 'text-muted-foreground bg-slate-400/10',
};

const roleIcons: Record<string, React.ElementType> = {
  OWNER: Crown,
  EDITOR: Edit2,
  VIEWER: Eye,
};

function MemberAvatar({ name, isOnline }: { name: string; isOnline: boolean }) {
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div className="relative">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-aether-500 to-purple-600 flex items-center justify-center text-xs font-medium text-foreground">
        {initials}
      </div>
      <div className={cn('absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-background', isOnline ? 'bg-green-400' : 'bg-stone-400')} />
    </div>
  );
}

function InviteModal({ roomId, onClose }: { roomId: string; onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'EDITOR' | 'VIEWER'>('EDITOR');
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    setTimeout(onClose, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-3xl p-6 border border-border mx-4"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-serif text-xl text-foreground">Invite Collaborator</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={16} />
          </button>
        </div>

        {sent ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3">
              <Check size={20} className="text-green-400" />
            </div>
            <p className="text-foreground font-medium">Invitation sent!</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground block mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="colleague@example.com"
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder-slate-600 focus:outline-none focus:border-aether-500/60 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-2">Permission Level</label>
              <div className="flex gap-2">
                {(['EDITOR', 'VIEWER'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={cn(
                      'flex-1 py-2.5 rounded-xl text-sm font-medium transition-all border',
                      role === r
                        ? 'bg-primary text-primary-foreground border-aether-500'
                        : 'bg-surface/80 backdrop-blur-md shadow-sm border-border border-border text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {r === 'EDITOR' ? 'Can Edit' : 'Can View'}
                  </button>
                ))}
              </div>
            </div>

            {/* Share link */}
            <div>
              <label className="text-xs text-muted-foreground block mb-1.5">Or share link</label>
              <div className="flex gap-2">
                <div className="flex-1 bg-secondary border border-border rounded-xl px-3 py-2.5 text-xs text-muted-foreground font-mono truncate">
                  https://aetherroom.com/invite/{roomId}/abc123...
                </div>
                <button className="p-2.5 bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border rounded-xl hover:border-white/20 transition-all text-muted-foreground hover:text-foreground">
                  <Copy size={14} />
                </button>
              </div>
            </div>

            <button
              onClick={handleSend}
              disabled={!email}
              className="w-full flex items-center justify-center gap-2 bg-aether-600 hover:bg-aether-500 disabled:opacity-50 text-foreground rounded-xl py-3 text-sm font-medium transition-colors"
            >
              <Mail size={14} />
              Send Invitation
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function CollaborationPage() {
  const [inviteModalRoom, setInviteModalRoom] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const filteredRooms = MOCK_ROOMS.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  const onlineCount = MOCK_ROOMS.flatMap((r) => r.members).filter((m) => m.isOnline).length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border px-8 py-5 sticky top-0 z-40 bg-background/95 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="font-serif text-2xl font-light text-foreground">Collaboration</h1>
            <p className="text-xs text-muted-foreground">{onlineCount} collaborators online now</p>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-2 text-xs text-green-400">
            <Wifi size={12} />
            <span>Live</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-8 space-y-8">
        {/* Pending invites */}
        {PENDING_INVITES.length > 0 && (
          <div>
            <h2 className="font-serif text-xl font-light text-foreground mb-4">
              Pending Invitations
              <span className="ml-2 text-sm text-aether-400 font-sans">({PENDING_INVITES.length})</span>
            </h2>
            <div className="space-y-3">
              {PENDING_INVITES.map((invite) => (
                <motion.div
                  key={invite.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4 p-4 bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-2xl border border-aether-500/20"
                >
                  <div className="w-10 h-10 rounded-xl bg-aether-600/20 flex items-center justify-center flex-shrink-0">
                    <Box size={18} className="text-aether-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm">{invite.roomName}</p>
                    <p className="text-xs text-muted-foreground">
                      Invited by <span className="text-stone-600 dark:text-stone-300">{invite.invitedBy}</span> as{' '}
                      <span className={cn('px-1.5 py-0.5 rounded text-[10px] font-medium', roleColors[invite.role])}>
                        {invite.role}
                      </span>
                      {' · '}
                      {invite.receivedAt}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-3 py-2 text-xs font-medium transition-colors">
                      <Check size={12} />
                      Accept
                    </button>
                    <button className="flex items-center gap-1.5 bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border hover:border-red-500/40 text-muted-foreground hover:text-red-400 rounded-xl px-3 py-2 text-xs transition-all">
                      <X size={12} />
                      Decline
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* My collaborative rooms */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-light text-foreground">Shared Rooms</h2>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search rooms..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-4 py-2 bg-secondary border border-border rounded-xl text-xs text-foreground placeholder-slate-600 focus:outline-none focus:border-aether-500/50 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredRooms.map((room) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-2xl p-5 border border-border hover:border-aether-500/20 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-aether-600/20 flex items-center justify-center">
                      <Box size={18} className="text-aether-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-sm">{room.name}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-muted-foreground">{room.style}</span>
                        <div className="w-1 h-1 rounded-full bg-slate-700" />
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock size={10} />
                          {room.lastActivity}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setInviteModalRoom(room.id)}
                      className="flex items-center gap-1.5 bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border hover:border-aether-500/40 rounded-xl px-3 py-2 text-xs text-muted-foreground hover:text-aether-300 transition-all"
                    >
                      <Plus size={12} />
                      Invite
                    </button>
                    <Link
                      href={`/editor/${room.id}`}
                      className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-3 py-2 text-xs font-medium transition-colors"
                    >
                      Open
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>

                {/* Members */}
                <div className="space-y-2">
                  {room.members.map((member) => {
                    const RoleIcon = roleIcons[member.role];
                    return (
                      <div key={member.id} className="flex items-center gap-3">
                        <MemberAvatar name={member.name} isOnline={member.isOnline} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-foreground">{member.name}</span>
                            <span className={cn('text-[10px] px-1.5 py-0.5 rounded font-medium flex items-center gap-1', roleColors[member.role])}>
                              <RoleIcon size={8} />
                              {member.role}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mt-0.5">
                            {member.isOnline ? (
                              <>
                                <Wifi size={9} className="text-green-400" />
                                <span className="text-[10px] text-green-400">Online now</span>
                              </>
                            ) : (
                              <>
                                <WifiOff size={9} className="text-slate-600" />
                                <span className="text-[10px] text-slate-600">Offline</span>
                              </>
                            )}
                          </div>
                        </div>
                        {member.role !== 'OWNER' && (
                          <button className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-2xl p-5 border border-border">
          <h3 className="font-medium text-foreground text-sm mb-3 flex items-center gap-2">
            <Share2 size={14} className="text-aether-400" />
            Collaboration Tips
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { tip: 'Changes sync instantly across all editors', icon: Wifi },
              { tip: 'Viewers can comment but not move furniture', icon: Eye },
              { tip: 'Use the chat panel to discuss design ideas live', icon: Users },
              { tip: 'Owners can transfer room ownership at any time', icon: Crown },
            ].map(({ tip, icon: Icon }) => (
              <div key={tip} className="flex items-start gap-2">
                <Icon size={12} className="text-aether-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {inviteModalRoom && (
        <InviteModal roomId={inviteModalRoom} onClose={() => setInviteModalRoom(null)} />
      )}
    </div>
  );
}
