'use client';

import { use, useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { QRCodeSVG } from 'qrcode.react';
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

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

type PublicProfile = {
  uid: string;
  displayName: string;
  username: string;
  rankTitle: string;
  totalPoints: number;
  bestStreak: number;
  totalDucksGiven: number;
  unlockedCount: number;
  badges: string[];
  rigPhotoUrl?: string;
  jeepNickname?: string;
  jeepYear?: string;
  jeepModel?: string;
  mods?: string;
  instagramHandle?: string;
};

function sanitize(raw: any, uid: string): PublicProfile {
  return {
    uid,
    displayName: raw?.displayName ?? raw?.username ?? 'Ducker',
    username: raw?.username ?? '',
    rankTitle: raw?.rankTitle ?? 'Sitting Duck',
    totalPoints: typeof raw?.totalPoints === 'number' ? raw.totalPoints : 0,
    bestStreak: typeof raw?.bestStreak === 'number' ? raw.bestStreak : 0,
    totalDucksGiven: typeof raw?.totalDucksGiven === 'number' ? raw.totalDucksGiven : 0,
    unlockedCount: Array.isArray(raw?.unlockedDucks) ? raw.unlockedDucks.length : 3,
    badges: Array.isArray(raw?.badges) ? raw.badges : [],
    rigPhotoUrl: typeof raw?.rigPhotoUrl === 'string' ? raw.rigPhotoUrl : undefined,
    jeepNickname: typeof raw?.jeepNickname === 'string' ? raw.jeepNickname : undefined,
    jeepYear: typeof raw?.jeepYear === 'string' ? raw.jeepYear : undefined,
    jeepModel: typeof raw?.jeepModel === 'string' ? raw.jeepModel : undefined,
    mods: typeof raw?.mods === 'string' ? raw.mods : undefined,
    instagramHandle: typeof raw?.instagramHandle === 'string' ? raw.instagramHandle : undefined,
  };
}

export default function ProfilePage({ params }: { params: Promise<{ uid: string }> }) {
  const { uid } = use(params);
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'users', uid));
        if (cancelled) return;
        if (!snap.exists()) {
          setError('Ducker not found.');
        } else {
          setProfile(sanitize(snap.data(), uid));
        }
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : 'Something went wrong.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [uid]);

  const qrValue = `ducku://profile/${uid}`;
  const cleanIg = profile?.instagramHandle?.replace(/^@/, '').trim();
  const rigLine = [
    [profile?.jeepYear, profile?.jeepModel].filter(Boolean).join(' '),
    profile?.jeepNickname ? `"${profile.jeepNickname}"` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-3xl bg-neutral-900 shadow-xl px-6 pt-8 pb-6 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-yellow-300" />

          {profile?.rigPhotoUrl && (
            <div className="mb-5 overflow-hidden rounded-2xl border border-neutral-800">
              <img
                src={profile.rigPhotoUrl}
                alt={`${profile.displayName}'s rig`}
                className="w-full h-48 object-cover"
              />
            </div>
          )}

          <div className="text-center px-2 pb-4">
            <div className="text-xs tracking-widest text-neutral-400 uppercase mb-1">Duck U</div>
            <h1 className="text-2xl font-black tracking-tight">
              {loading ? 'Loading...' : error ? 'Ducker not found' : profile?.displayName ?? 'Ducker'}
            </h1>
            {profile && (
              <div className="text-sm font-semibold text-yellow-300 mt-1">{profile.rankTitle}</div>
            )}
            {rigLine && (
              <div className="text-xs text-neutral-300 mt-1.5">{rigLine}</div>
            )}
            {profile?.mods && (
              <div className="text-xs text-neutral-400 mt-1 line-clamp-2">{profile.mods}</div>
            )}
            {cleanIg && (
              <a
                href={`https://instagram.com/${cleanIg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2.5 text-xs px-3 py-1 rounded-full bg-neutral-800 text-neutral-200 hover:text-yellow-300 transition"
              >
                @{cleanIg}
              </a>
            )}
          </div>

          {profile && (
            <div className="grid grid-cols-2 gap-3 pb-5">
              <div className="rounded-xl bg-neutral-800 text-center py-3.5">
                <div className="text-2xl font-bold text-yellow-300">{profile.totalPoints}</div>
                <div className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">Total points</div>
              </div>
              <div className="rounded-xl bg-neutral-800 text-center py-3.5">
                <div className="text-2xl font-bold text-yellow-300">{profile.bestStreak}</div>
                <div className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">Best streak</div>
              </div>
              <div className="rounded-xl bg-neutral-800 text-center py-3.5">
                <div className="text-2xl font-bold text-yellow-300">{profile.totalDucksGiven}</div>
                <div className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">Ducks given</div>
              </div>
              <div className="rounded-xl bg-neutral-800 text-center py-3.5">
                <div className="text-2xl font-bold text-yellow-300">{profile.unlockedCount}/13</div>
                <div className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">Flock unlocked</div>
              </div>
            </div>
          )}

          {profile && profile.badges.length > 0 && (
            <div className="flex flex-wrap gap-2 pb-4 justify-center">
              {profile.badges.map((b) => (
                <span
                  key={b}
                  className="text-xs px-3 py-1 rounded-full bg-yellow-300/10 text-yellow-300 border border-yellow-300/20"
                >
                  {b}
                </span>
              ))}
            </div>
          )}

          {profile && (
            <div className="bg-neutral-100 rounded-2xl p-4 flex items-center justify-center mb-5">
              <QRCodeSVG value={qrValue} size={220} bgColor="#ffffff" fgColor="#0a0a0a" level="M" />
            </div>
          )}

          <div className="space-y-2.5">
            <a
              href={qrValue}
              className="block w-full bg-yellow-300 hover:bg-yellow-200 text-neutral-950 text-center font-bold py-3 rounded-xl transition"
            >
              Open in Duck U App
            </a>
            <a
              href="/"
              className="block w-full border border-neutral-700 hover:border-yellow-300/60 text-neutral-200 text-center font-semibold py-2.5 rounded-xl transition text-sm"
            >
              Get Duck U
            </a>
          </div>

          <p className="text-xs text-center text-neutral-500 mt-3">
            Tap above to duck {profile?.displayName ?? 'them'} in the app, or scan this QR from Duck U.
          </p>
        </div>
        <p className="text-center text-neutral-600 text-xs mt-6">
          Duck U · ducku.app
        </p>
      </div>
    </main>
  );
}