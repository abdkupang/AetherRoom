'use client';

import dynamic from 'next/dynamic';

const EditorClient = dynamic(() => import('./EditorClient'), { 
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        <p className="text-sm text-muted-foreground font-serif">Loading Studio...</p>
      </div>
    </div>
  )
});

export default function EditorPage({ params }: { params: { id: string } }) {
  return <EditorClient params={params} />;
}
