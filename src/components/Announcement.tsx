'use client';

import { useEffect, useState } from 'react';
import { DISCORD_URL } from './links';

// Site-wide notice, shown as a bar at the bottom of every page until the
// visitor closes it. Edit it here; change `id` when the text changes so the
// new notice shows again for people who closed the old one. Set
// ANNOUNCEMENT to null to remove the bar.
const ANNOUNCEMENT: { id: string; text: string; linkLabel: string; href: string } | null = {
  id: '2026-12-vote-ext',
  text: 'Holders: a vote on reducing the early supply is open until January 2, 23:59 UTC. Node operators: v4.5.0 or newer is required.',
  linkLabel: 'Details on Discord',
  href: DISCORD_URL,
};

export default function Announcement() {
  const [open, setOpen] = useState(false);
  const key = ANNOUNCEMENT ? `announcement-closed:${ANNOUNCEMENT.id}` : '';

  useEffect(() => {
    if (!ANNOUNCEMENT) return;
    try {
      setOpen(localStorage.getItem(key) !== '1');
    } catch {
      setOpen(true);
    }
  }, [key]);

  if (!ANNOUNCEMENT || !open) return null;

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(key, '1');
    } catch {}
  };

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="fixed bottom-0 inset-x-0 z-40 bg-space-950/95 backdrop-blur border-t border-crystal-500/30"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-3 px-4 py-2.5 text-xs sm:text-sm font-mono text-slate-200">
        <p className="flex-1">
          {ANNOUNCEMENT.text}{' '}
          <a
            href={ANNOUNCEMENT.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-crystal-400 underline underline-offset-2 hover:text-crystal-300 whitespace-nowrap"
          >
            {ANNOUNCEMENT.linkLabel}
          </a>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Close announcement"
          className="shrink-0 px-2 text-lg leading-none text-space-600 hover:text-crystal-400"
        >
          ×
        </button>
      </div>
    </div>
  );
}
