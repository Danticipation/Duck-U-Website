// Replace this with your Stripe Payment Link or Shopify URL when ready:
const STICKER_ORDER_URL =
  'mailto:sharpe503@gmail.com?subject=Duck%20U%20Starter%20Pack%20Order';

const MerchForum = () => {
  return (
    <section
      id="merch"
      className="border-t border-yellow-400/10 bg-gradient-to-b from-stone-900 to-stone-950 py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="duck-headline mb-4 text-3xl font-black tracking-tight">
            Get your rig sticker &amp; join the flock
          </h2>
          <p className="text-zinc-300">
            Every Duck U QR decal on a Jeep window turns parking lots and
            trailheads into live game boards.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <article
            aria-labelledby="merch-card-title"
            className="flex flex-col justify-between rounded-2xl border border-yellow-400/40 bg-stone-950/80 p-6"
          >
            <div>
              <div className="mb-3 inline-flex rounded-full border border-yellow-400/60 bg-yellow-400/10 px-3 py-1 text-xs font-semibold uppercase text-yellow-300">
                Starter Gear
              </div>
              <h3
                id="merch-card-title"
                className="mb-2 text-lg font-semibold text-zinc-50"
              >
                Duck U QR Sticker &amp; Starter Packs
              </h3>
              <p className="mb-4 text-sm text-zinc-300">
                Weatherproof vinyl QR decals linked straight to your Duck U
                profile—plus custom ducks for your dash.
              </p>
              <ul className="mb-6 space-y-2 text-sm text-zinc-300">
                <li className="flex items-center justify-between rounded-lg bg-stone-900/80 px-3 py-2">
                  <span>Custom Rig QR Window Decal</span>
                  <span className="font-bold text-yellow-300">$8</span>
                </li>
                <li className="flex items-center justify-between rounded-lg bg-stone-900/80 px-3 py-2">
                  <span>Starter Pack (2 Decals + 1 Duck)</span>
                  <span className="font-bold text-yellow-300">$15</span>
                </li>
              </ul>
            </div>
            <a
              href={STICKER_ORDER_URL}
              className="block w-full rounded-xl bg-yellow-400 py-3 text-center text-sm font-bold text-stone-950 transition hover:bg-yellow-300"
            >
              Order Rig Stickers
            </a>
          </article>

          <article
            id="forum"
            aria-labelledby="forum-card-title"
            className="flex flex-col justify-between rounded-2xl border border-yellow-400/25 bg-stone-950/70 p-6"
          >
            <div>
              <div className="mb-3 inline-flex rounded-full border border-yellow-400/60 bg-yellow-400/10 px-3 py-1 text-xs font-semibold uppercase text-yellow-300">
                Coming soon
              </div>
              <h3
                id="forum-card-title"
                className="mb-2 text-lg font-semibold text-zinc-50"
              >
                Jeep Flock Forum &amp; Club Drops
              </h3>
              <p className="text-sm text-zinc-300">
                A simple space for Jeepers to find meets, share trail runs, and
                host local club duck drops.
              </p>
            </div>
            <a
              href="#leaderboard"
              className="mt-6 block w-full rounded-xl border border-yellow-400/30 py-3 text-center text-sm font-semibold text-yellow-300 transition hover:border-yellow-400/70"
            >
              See Live Pond Standings
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};

export default MerchForum;