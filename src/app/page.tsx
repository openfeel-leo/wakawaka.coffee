import Image from "next/image";

const tokenAddress = "waka9EpX66KokDMYiNWVkcrh6jtZCBgprkVKvJa72td";
const twitterUrl = "https://x.com/wakawakacoffee";

const tokenSteps = [
  {
    label: "01",
    title: "Meet WakaWaka",
    body: "A loud green coffee meme built around one over-caffeinated mascot and a community that refuses to stay quiet.",
  },
  {
    label: "02",
    title: "Find the token",
    body: "WAKAWAKA lives on Solana. Always verify the official contract address before trading.",
  },
  {
    label: "03",
    title: "Grow the cafe",
    body: "Memes, coffee rituals, community posts, and strange little cafe lore keep the WakaWaka signal alive.",
  },
];

const vibes = ["coffee", "solana", "meme", "wakawaka", "community"];

const roastedBeans = [
  {
    name: "Lem Kaffa Geisha",
    origin: "Ethiopia",
    region: "Lem Kaffa",
    grade: "AA",
    altitude: "1800–2200m",
    variety: "Geisha",
    process: "Natural",
    roast: "Light / Light-Medium",
    flavors: ["Bergamot", "Sweet Orange", "Green Tea", "Low Acidity · High Sweetness"],
    price: 88,
  },
  {
    name: "G1 Green Label Geisha",
    origin: "Ethiopia",
    region: "Geisha Village · Dimma 053",
    grade: "G1 Green Label",
    altitude: "1966–2019m",
    variety: "Illubabor Forest 1974",
    process: "Washed",
    roast: "Light / Light-Medium",
    flavors: ["Floral", "Red Apple", "Mandarin", "Dried Fruit", "Dried Mango", "Caramel"],
    price: 78,
  },
  {
    name: "Huakui King",
    origin: "Ethiopia",
    region: "Guji · Hambella · Buku Abel",
    grade: "G1",
    altitude: "2280m",
    variety: "Heirloom",
    process: "Washed",
    roast: "Light / Light-Medium",
    flavors: ["Jasmine", "Aromatic Lemon", "Citrus", "Pear Juice"],
    price: 68,
  },
  {
    name: "GUJI",
    origin: "Ethiopia",
    region: "Guji",
    grade: "G2",
    altitude: "1700–2000m",
    variety: "Heirloom",
    process: "Natural",
    roast: "Light / Light-Medium",
    flavors: ["Citrus", "Creamy Grape", "Berries"],
    price: 58,
  },
  {
    name: "Yellow Bourbon · São Paulo",
    origin: "Brazil · Queen Estate",
    region: "São Paulo",
    grade: "NY.2",
    altitude: "900–1200m",
    variety: "Yellow Bourbon",
    process: "Natural",
    roast: "Medium / Medium-Dark",
    flavors: ["Walnut", "Almond", "Butter", "Milk Chocolate"],
    price: 58,
  },
  {
    name: "Yellow Bourbon · Mogiana",
    origin: "Brazil · Queen Estate",
    region: "Mogiana",
    grade: "NY.2",
    altitude: "1200–1400m",
    variety: "Yellow Bourbon",
    process: "Natural",
    roast: "Medium / Medium-Dark",
    flavors: ["Nuts", "Vanilla", "Chocolate"],
    price: 58,
  },
];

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
            <a className="nav-chip pop-hover" href="#beans">
              Roasted Beans
            </a>
            <a className="nav-chip pop-hover" href="#token">
              Token
            </a>
            <a className="nav-chip pop-hover" href="#roadmap">
              Cafe Plan
            </a>
            <a className="nav-chip pop-hover" href="#community">
              Official Links
            </a>
          </div>
          <a
            className="button-pop pop-hover bg-black text-[#55ff5f]"
            href={twitterUrl}
            target="_blank"
            rel="noreferrer"
          >
            Follow X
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
              $WAKAWAKA on solana
            </p>
            <h1 className="max-w-3xl text-[clamp(3.7rem,9.5vw,8rem)] font-black leading-[0.88] tracking-normal">
              WAKA
              <br />
              WAKA
              <br />
              COFFEE
            </h1>
            <p className="mt-6 max-w-2xl border-l-[6px] border-black pl-5 text-xl font-bold leading-8 sm:text-2xl">
              A caffeinated Solana meme cafe powered by coffee, weird drawings,
              and the loud green WakaWaka signal.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="button-pop pop-hover bg-[#f5ff38] text-black" href="#token">
                View token
              </a>
              <a className="button-pop pop-hover bg-white text-black" href={twitterUrl}
                target="_blank"
                rel="noreferrer">
                Join community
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
              official token: WAKAWAKA on Solana
            </div>
          </div>
        </div>
      </section>

      <section id="beans" className="scroll-mt-16 border-t-[5px] border-black bg-[#fff8e8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="kicker bg-[#ff7ad9] text-black">Hand Roasted Coffee</p>
              <h2 className="mt-5 max-w-4xl text-4xl font-black leading-none sm:text-6xl">
                Freshly hand-roasted beans.
                <span className="mt-2 block text-[#24952c]">Small batches. Direct flame.</span>
              </h2>
            </div>
            <div className="border-l-[6px] border-black pl-5 text-lg font-bold leading-7">
              <p>Every coffee is roasted by hand in small batches, from light to medium-dark.</p>
              <p className="mt-2 text-sm font-black uppercase tracking-[0.12em]">
                All bags 100g · Current prices shown below
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {roastedBeans.map((bean, index) => (
              <article
                className={`coffee-card ${index % 2 === 0 ? "bg-white" : "bg-[#f5ff38]"}`}
                key={`${bean.name}-${bean.region}`}
              >
                <div className="flex items-start justify-between gap-4 border-b-[3px] border-black pb-5">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-black/60">
                      No. {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-2xl font-black leading-tight">{bean.name}</h3>
                    <p className="mt-1 text-sm font-bold">{bean.region}</p>
                  </div>
                  <div className="shrink-0 rotate-2 border-[3px] border-black bg-[#55dd58] px-3 py-2 text-center shadow-[4px_4px_0_#000]">
                    <p className="text-2xl font-black leading-none">¥{bean.price}</p>
                    <p className="mt-1 text-[0.65rem] font-black uppercase tracking-wider">100g</p>
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  <div>
                    <dt className="coffee-label">Origin</dt>
                    <dd className="coffee-value">{bean.origin}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">Grade</dt>
                    <dd className="coffee-value">{bean.grade}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">Altitude</dt>
                    <dd className="coffee-value">{bean.altitude}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">Process</dt>
                    <dd className="coffee-value">{bean.process}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="coffee-label">Variety</dt>
                    <dd className="coffee-value">{bean.variety}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">Roasting Method</dt>
                    <dd className="coffee-value">Hand-Net · Direct Flame</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">Roast Level</dt>
                    <dd className="coffee-value">{bean.roast}</dd>
                  </div>
                </dl>

                <div className="mt-5 border-t-[3px] border-black pt-5">
                  <p className="coffee-label">Tasting Notes</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {bean.flavors.map((flavor) => (
                      <span className="flavor-chip" key={flavor}>{flavor}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-center text-sm font-black">
            Small-batch roasting creates subtle variations. Tasting notes may shift with grind, water temperature, and brewing method.
          </p>
        </div>
      </section>

      <section id="token" className="border-y-[5px] border-black bg-black py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="kicker bg-[#55ff5f] text-black">Token</p>
            <h2 className="mt-5 text-4xl font-black leading-none sm:text-6xl">
              WakaWaka Coffee is live on Solana.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card-pop bg-[#55dd58] text-black">
              <h3 className="card-title">Symbol</h3>
              <p className="card-body">WAKAWAKA</p>
            </div>
            <div className="card-pop bg-white text-black">
              <h3 className="card-title">Chain</h3>
              <p className="card-body">Solana</p>
            </div>
            <div className="card-pop bg-[#f5ff38] text-black">
              <h3 className="card-title">Contract</h3>
              <p className="card-body break-all font-mono text-sm">{tokenAddress}</p>
            </div>
            <div className="card-pop bg-[#ff7ad9] text-black">
              <h3 className="card-title">No promise</h3>
              <p className="card-body">Meme culture only. No guarantees, no yield talk, no magic beans.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="bg-[#f5ff38] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="kicker bg-white text-black">Cafe Plan</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-black leading-none sm:text-6xl">
                Brew the meme. Spread the signal. Keep it weird.
              </h2>
            </div>
            <p className="max-w-md text-lg font-bold leading-7">
              The official WakaWaka Coffee page collects the token address, social
              link, and community story in one place.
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
            <p className="kicker bg-[#55dd58] text-black">Official Links</p>
            <h2 className="mt-5 text-4xl font-black leading-none sm:text-6xl">
              The cafe is open. Follow the green signal.
            </h2>
            <p className="mt-6 max-w-2xl text-xl font-bold leading-8">
              Follow the official X account and verify the Solana token address
              before interacting with WAKAWAKA anywhere else.
            </p>
          </div>
          <div className="rotate-1 border-[5px] border-black bg-[#55dd58] p-6 shadow-[14px_14px_0_#000]">
            <p className="text-sm font-black uppercase tracking-[0.18em]">
              official checklist
            </p>
            <ul className="mt-5 space-y-4 text-xl font-black">
              <li className="break-all">Contract: {tokenAddress}</li>
              <li>Symbol: WAKAWAKA</li>
              <li>Chain: Solana</li>
              <li>
                Official X:{" "}
                <a className="underline" href={twitterUrl} target="_blank" rel="noreferrer">
                  @wakawakacoffee
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="border-t-[5px] border-black bg-[#050505] px-4 py-8 text-[#55ff5f] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm font-black uppercase tracking-[0.12em] sm:flex-row">
          <p>WakaWaka Coffee</p>
          <p>wakawaka.coffee - WAKAWAKA on solana</p>
        </div>
      </footer>
    </main>
  );
}
