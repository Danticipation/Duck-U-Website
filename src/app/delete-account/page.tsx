import Link from 'next/link';

export const metadata = {
  title: 'Delete Your Duck U Account',
  description:
    'Learn how to permanently delete your Duck U account and what data is deleted or retained.',
};

export default function DeleteAccountPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-zinc-100">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-yellow-300">
        Duck U
      </p>
      <h1 className="mb-6 text-3xl font-black tracking-tight">
        Delete Your Account
      </h1>
      <p className="mb-6 text-zinc-300">
        You can permanently delete your <strong>Duck U</strong> account and
        associated profile data at any time—either directly inside the app or by
        emailing us if you no longer have the app installed.
      </p>

      <h2 className="mb-3 text-xl font-bold">Option 1: Delete in the Duck U App</h2>
      <ol className="mb-6 list-decimal space-y-2 pl-6 text-zinc-300">
        <li>Open the <strong>Duck U</strong> app and sign in to your account.</li>
        <li>Tap the <strong>Profile</strong> tab in the bottom navigation bar.</li>
        <li>Scroll to the bottom and tap <strong>Delete my account</strong>.</li>
        <li>
          If you have not signed in recently, sign out and sign back in first so
          we can verify it is you.
        </li>
        <li>Confirm deletion when prompted.</li>
      </ol>

      <h2 className="mb-3 text-xl font-bold">Option 2: Request Deletion by Email</h2>
      <p className="mb-4 text-zinc-300">
        If you cannot access the app, send an email from the address linked to
        your Duck U account to{' '}
        <a
          href="mailto:LoneSharpeLabs@gmail.com?subject=Duck%20U%20Account%20Deletion%20Request"
          className="font-semibold text-yellow-300 underline hover:text-yellow-200"
        >
          LoneSharpeLabs@gmail.com
        </a>{' '}
        with the subject line <strong>Duck U Account Deletion Request</strong>.
        Please include your display name (if you remember it) so we can locate
        your account quickly.
      </p>
      <p className="mb-6 text-zinc-300">
        Email deletion requests are completed within <strong>30 days</strong>.
      </p>

      <h2 className="mb-3 text-xl font-bold">What data is deleted</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6 text-zinc-300">
        <li>
          <strong>Account credentials:</strong> your email address and Firebase
          sign-in ID.
        </li>
        <li>
          <strong>Profile details:</strong> display name, Jeep year/model/color/nickname,
          mods, Instagram handle, points, streaks, and unlocked flock.
        </li>
        <li>
          <strong>Rig photo:</strong> any Jeep photo you uploaded to Duck U.
        </li>
        <li>
          <strong>Notification token:</strong> your device push-alert token.
        </li>
      </ul>

      <h2 className="mb-3 text-xl font-bold">What data is kept and for how long</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6 text-zinc-300">
        <li>
          <strong>Game scan records:</strong> historical duck scan events are
          kept in read-only form to preserve accurate scoring, leaderboards, and
          anti-cheat integrity for other players. Once your account and profile
          are deleted, these records are no longer linked to your name, email
          address, or photo.
        </li>
        <li>
          <strong>Standard backups:</strong> encrypted infrastructure backups
          managed by Firebase/Google Cloud expire automatically according to
          their standard retention cycle.
        </li>
      </ul>

      <p className="text-zinc-300">
        Questions? Email{' '}
        <a
          href="mailto:LoneSharpeLabs@gmail.com"
          className="font-semibold text-yellow-300 underline hover:text-yellow-200"
        >
          LoneSharpeLabs@gmail.com
        </a>{' '}
        or review our{' '}
        <Link
          href="/privacy"
          className="font-semibold text-yellow-300 underline hover:text-yellow-200"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </main>
  );
}