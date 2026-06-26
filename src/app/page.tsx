import Image from "next/image";

const tokenSteps = [
  {
    label: "01",
    title: "Brew the meme",
    body: "WakaWaka starts as a high-caffeine coffee character with a loud green signal and a very unserious face.",
  },
  {
    label: "02",
    title: "Launch on Solana",
    body: "The token is planned for Solana, built for fast community movement and low-friction coffee-fueled chaos.",
  },
  {
    label: "03",
    title: "Grow the cafe",
    body: "Website, socials, merch, coffee drops, and community rituals can all orbit the same strange little cup.",
  },
];

const vibes = ["coffee", "solana", "meme", "community", "no sleep"];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#55dd58] text-[#050505]">
      <header className="sticky top-0 z-30 border-b-[3px] border-black bg-[#55dd58]/92 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            className="rounded-full border-[3px] border-black bg-white px-4 py-2 text-base font-black uppercase tracking-[0.08em] shadow-[4px_4px_0_#000]"
            href="#top"
          >
            WakaWaka
          </a>
          <div className="hidden items-center gap-3 text-sm font-black uppercase md:flex">
            <a className="nav-chip pop-hover" href="#token">
              Token
            </a>
            <a className="nav-chip pop-hover" href="#roadmap">
              Roadmap
            </a>
            <a className="nav-chip pop-hover" href="#community">
              Community
            </a>
          </div>
          <a className="button-pop pop-hover bg-black text-[#55ff5f]" href="#community">
            Join soon
          </a>
        </nav>
      </header>

      <section id="top" className="relative">
        <div className="absolute left-[-120px] top-24 h-72 w-72 rounded-full border-[24px] border-black/10" />
        <div className="absolute bottom-[-80px] right-[-80px] h-56 w-56 rotate-12 rounded-[36px] border-[18px] border-black/10" />

        <div className="mx-auto grid min-h-[calc(100svh-69px)] max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:py-14">
          <div className="relative z-10">
            <div className="mb-6 flex flex-wrap gap-2">
              {vibes.map((vibe) => (
                <span className="tag" key={vibe}>
                  #{vibe}
                </span>
              ))}
            </div>

            <p className="mb-4 max-w-max -rotate-1 border-[3px] border-black bg-[#f5ff38] px-4 py-2 text-sm font-black uppercase tracking-[0.18em] shadow-[5px_5px_0_#000]">
              coffee coin loading on solana
            </p>
            <h1 className="max-w-3xl text-[clamp(3.7rem,9.5vw,8rem)] font-black leading-[0.88] tracking-normal">
              WAKA
              <br />
              WAKA
              <br />
              COFFEE
            </h1>
            <p className="mt-6 max-w-2xl border-l-[6px] border-black pl-5 text-xl font-bold leading-8 sm:text-2xl">
              A caffeinated meme cafe for Solana. No sleepy roadmap, no beige
              startup voice, just a green signal for people who like coffee,
              weird drawings, and internet culture.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="button-pop pop-hover bg-[#f5ff38] text-black" href="#token">
                Read the brew
              </a>
              <a className="button-pop pop-hover bg-white text-black" href="#roadmap">
                See roadmap
              </a>
            </div>
          </div>

          <div className="relative z-10">
            <div className="absolute -left-5 -top-5 hidden rotate-[-10deg] border-[3px] border-black bg-[#f5ff38] px-5 py-2 text-xl font-black shadow-[5px_5px_0_#000] sm:block">
              WAKA?
            </div>
            <div className="hero-frame relative aspect-[3000/1397] overflow-hidden border-[5px] border-black bg-[#4fdc55] shadow-[14px_14px_0_#000]">
              <Image
                src="/images/wakawaka.png"
                alt="WakaWaka hand drawn characters on a bright green background"
                fill
                priority
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mx-auto mt-5 max-w-xl rounded-full border-[3px] border-black bg-white px-5 py-3 text-center text-sm font-black uppercase shadow-[6px_6px_0_#000]">
              mascot energy: confused, over-caffeinated, chain-aware
            </div>
          </div>
        </div>
      </section>

      <section id="token" className="border-y-[5px] border-black bg-black py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="kicker bg-[#55ff5f] text-black">The token idea</p>
            <h2 className="mt-5 text-4xl font-black leading-none sm:text-6xl">
              Coffee culture, but make it on-chain.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card-pop bg-[#55dd58] text-black">
              <h3 className="card-title">Symbol</h3>
              <p className="card-body">$WAKA, $COFFEE, or whatever the community finally screams the loudest.</p>
            </div>
            <div className="card-pop bg-white text-black">
              <h3 className="card-title">Chain</h3>
              <p className="card-body">Planned for Solana, with details published before launch.</p>
            </div>
            <div className="card-pop bg-[#f5ff38] text-black">
              <h3 className="card-title">Utility mood</h3>
              <p className="card-body">Community, merch experiments, coffee drops, meme rituals, and cafe lore.</p>
            </div>
            <div className="card-pop bg-[#ff7ad9] text-black">
              <h3 className="card-title">No promise</h3>
              <p className="card-body">This is culture-first. No guarantees, no yield talk, no magic beans.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="bg-[#f5ff38] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="kicker bg-white text-black">Roadmap</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-black leading-none sm:text-6xl">
                Brew first. Launch clean. Keep it weird.
              </h2>
            </div>
            <p className="max-w-md text-lg font-bold leading-7">
              The current page is a launch shell. Contract address, socials, and
              token details can drop in when they are finalized.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {tokenSteps.map((step) => (
              <article className="card-pop bg-[#55dd58]" key={step.label}>
                <span className="mb-7 inline-flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-black bg-white text-xl font-black">
                  {step.label}
                </span>
                <h3 className="card-title">{step.title}</h3>
                <p className="card-body">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="community" className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="kicker bg-[#55dd58] text-black">Community</p>
            <h2 className="mt-5 text-4xl font-black leading-none sm:text-6xl">
              The cafe is not open yet. The counter is being built.
            </h2>
            <p className="mt-6 max-w-2xl text-xl font-bold leading-8">
              Add your X, Telegram, Discord, token address, and chart links
              here when they exist. For now, this page gives WakaWaka a clear
              identity before the Solana launch.
            </p>
          </div>
          <div className="rotate-1 border-[5px] border-black bg-[#55dd58] p-6 shadow-[14px_14px_0_#000]">
            <p className="text-sm font-black uppercase tracking-[0.18em]">
              launch checklist
            </p>
            <ul className="mt-5 space-y-4 text-xl font-black">
              <li>Contract: coming soon</li>
              <li>Chart: coming soon</li>
              <li>X / Telegram: coming soon</li>
              <li>Coffee drops: brewing</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="border-t-[5px] border-black bg-[#050505] px-4 py-8 text-[#55ff5f] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm font-black uppercase tracking-[0.12em] sm:flex-row">
          <p>WakaWaka Coffee</p>
          <p>wakawaka.coffee - caffeine, memes, solana</p>
        </div>
      </footer>
    </main>
  );
}
