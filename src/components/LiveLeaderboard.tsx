'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCWGhozVDFASht0KWJc4zGXRemXXcnyo2Q',
  authDomain: 'duck-u.firebaseapp.com',
  projectId: 'duck-u',
  storageBucket: 'duck-u.firebasestorage.app',
  messagingSenderId: '153710852057',
  appId: '1:153710852057:web:f3bf228789bd0add158bc8',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

type LeaderEntry = {
  uid: string;
  displayName: string;
  rankTitle: string;
  totalPoints: number;
  jeepLabel?: string;
};

export default function LiveLeaderboard() {
  const [leaders, setLeaders] = useState<LeaderEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const q = query(
          collection(db, 'users'),
          orderBy('totalPoints', 'desc'),
          limit(10)
        );
        const snap = await getDocs(q);
        if (cancelled) return;
        const rows: LeaderEntry[] = snap.docs.map((d) => {
          const data = d.data();
          const jeepLabel = [data?.jeepYear, data?.jeepModel]
            .filter(Boolean)
            .join(' ');
          return {
            uid: d.id,
            displayName: data?.displayName ?? data?.username ?? 'Ducker',
            rankTitle: data?.rankTitle ?? 'Sitting Duck',
            totalPoints: typeof data?.totalPoints === 'number' ? data.totalPoints : 0,
            jeepLabel: jeepLabel || data?.jeepNickname || undefined,
          };
        });
        setLeaders(rows);
      } catch {
        if (!cancelled) setLeaders([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="leaderboard"
      className="border-t border-yellow-400/10 bg-stone-950 py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex rounded-full border border-yellow-400/50 bg-yellow-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300">
            Live Pond Standings
          </div>
          <h2 className="duck-headline text-3xl font-black tracking-tight text-zinc-50">
            Top 10 Duckers
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Tap any player to view their rig card or duck them in the app.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-yellow-400/20 bg-stone-900/70">
          {loading ? (
            <div className="p-8 text-center text-sm text-zinc-400">
              Loading live standings...
            </div>
          ) : leaders.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-400">
              No scores yet—be the first to claim the pond.
            </div>
          ) : (
            <ul className="divide-y divide-stone-800">
              {leaders.map((entry, idx) => {
                const rank = idx + 1;
                const isTopThree = rank <= 3;
                return (
                  <li key={entry.uid}>
                    <Link
                      href={`/profile/${entry.uid}`}
                      className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-stone-800/60"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black ${
                            isTopThree
                              ? 'bg-yellow-400 text-stone-950'
                              : 'bg-stone-800 text-zinc-300'
                          }`}
                        >
                          {rank}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-bold text-zinc-50">
                            {entry.displayName}
                          </div>
                          <div className="truncate text-xs text-zinc-400">
                            {entry.rankTitle}
                            {entry.jeepLabel ? ` · ${entry.jeepLabel}` : ''}
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="text-lg font-black text-yellow-300">
                          {entry.totalPoints}
                        </span>
                        <span className="ml-1 text-xs uppercase text-zinc-400">
                          pts
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}