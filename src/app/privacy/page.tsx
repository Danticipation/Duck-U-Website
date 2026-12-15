export const metadata = {
  title: 'Duck U Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-zinc-100">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-yellow-300">Duck U</p>
      <h1 className="mb-6 text-3xl font-black tracking-tight">Privacy Policy</h1>
      <p className="mb-6 text-zinc-300">Duck U collects only what the game needs.</p>

      <h2 className="mb-2 text-xl font-bold">What we collect</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6 text-zinc-300">
        <li>Account: your email and sign-in ID.</li>
        <li>Profile: name, Jeep info, and photo you choose.</li>
        <li>Game: scans, points, rank, and duck picks.</li>
        <li>Phone alerts: a device token, only if you allow it.</li>
      </ul>

      <h2 className="mb-2 text-xl font-bold">How we use it</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6 text-zinc-300">
        <li>To run the game and show your profile.</li>
        <li>To send duck alerts you asked for.</li>
        <li>To keep the game safe and fair.</li>
      </ul>

      <h2 className="mb-2 text-xl font-bold">Your choices</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6 text-zinc-300">
        <li>You can edit your profile in the app.</li>
        <li>You can delete your account in the app.</li>
        <li>You can turn off alerts on your phone.</li>
      </ul>

      <p className="text-zinc-300">We do not sell your personal data.</p>
    </main>
  );
}
