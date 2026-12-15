export const metadata = {
  title: 'Duck U Terms',
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-zinc-100">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-yellow-300">Duck U</p>
      <h1 className="mb-6 text-3xl font-black tracking-tight">Terms</h1>
      <p className="mb-6 text-zinc-300">By using Duck U, you agree to these rules.</p>

      <h2 className="mb-2 text-xl font-bold">Play fair</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6 text-zinc-300">
        <li>Only scan real Duck U QR codes.</li>
        <li>Do not cheat, spam, or break the game.</li>
        <li>Do not use the app to bother or harm others.</li>
      </ul>

      <h2 className="mb-2 text-xl font-bold">Your account</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6 text-zinc-300">
        <li>You are responsible for your account.</li>
        <li>You can delete your account in the app.</li>
      </ul>

      <h2 className="mb-2 text-xl font-bold">The game</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6 text-zinc-300">
        <li>Duck U may change or stop features at any time.</li>
        <li>Duck U is for fun. Use it safely and follow local laws.</li>
      </ul>
    </main>
  );
}
