import Image from "next/image";

const menuItems = [
  {
    name: "Waka House Blend",
    note: "Chocolate, toasted nut, orange peel",
    price: "$18",
  },
  {
    name: "Morning Filter",
    note: "Seasonal single-origin drip coffee",
    price: "$6",
  },
  {
    name: "Cold Bloom",
    note: "Slow-steeped, clean, lightly sweet",
    price: "$7",
  },
];

const features = [
  "Small-batch roasted beans",
  "Direct trade sourcing",
  "Brew guides for every bag",
  "Local pickup and fresh delivery",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f4ec] text-[#1f1a17]">
      <header className="sticky top-0 z-20 border-b border-black/10 bg-[#f8f4ec]/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a className="text-lg font-semibold tracking-[0.14em]" href="#">
            WAKAWAKA
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-[#4f463f] sm:flex">
            <a href="#coffee">Coffee</a>
            <a href="#menu">Menu</a>
            <a href="#visit">Visit</a>
          </div>
          <a
            className="rounded-full bg-[#1f1a17] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#3d312a]"
            href="mailto:hello@wakawaka.coffee"
          >
            Say hello
          </a>
        </nav>
      </header>

      <section className="relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100svh-73px)] max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-[#8a4d2a]">
              Specialty coffee for brighter mornings
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-normal text-[#17120f] sm:text-6xl lg:text-7xl">
              WakaWaka Coffee
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#5f534b]">
              Fresh roasted coffee, thoughtful brewing, and a warm everyday
              ritual from wakawaka.coffee.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                className="rounded-full bg-[#17624a] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#104937]"
                href="#menu"
              >
                View menu
              </a>
              <a
                className="rounded-full border border-[#1f1a17]/25 px-6 py-3 text-center text-sm font-semibold text-[#1f1a17] transition hover:border-[#1f1a17] hover:bg-white/55"
                href="#coffee"
              >
                Explore beans
              </a>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[8px] shadow-2xl shadow-black/20">
            <Image
              src="/images/wakawaka-coffee-hero.png"
              alt="A warm coffee bar scene with a cup of coffee and roasted beans"
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="coffee" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#17624a]">
              Our coffee
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">
              Roasted for clarity, balance, and easy repeat cups.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                className="rounded-[8px] border border-black/10 bg-[#fbfaf7] p-6"
                key={feature}
              >
                <p className="text-lg font-semibold">{feature}</p>
                <p className="mt-3 leading-7 text-[#665b52]">
                  Built for home brewers and cafe regulars who want coffee that
                  tastes alive without feeling complicated.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="bg-[#102820] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f3b56b]">
                Cafe menu
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">
                Simple, seasonal, brewed well.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-white/72">
              A starting menu for launch. Swap these items as the cafe or online
              shop becomes more concrete.
            </p>
          </div>

          <div className="mt-10 divide-y divide-white/14 border-y border-white/14">
            {menuItems.map((item) => (
              <div
                className="grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:items-center"
                key={item.name}
              >
                <div>
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <p className="mt-2 text-white/70">{item.note}</p>
                </div>
                <p className="text-lg font-semibold text-[#f3b56b]">
                  {item.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="bg-[#f8f4ec] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8a4d2a]">
              Launch ready
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">
              A clean foundation for your Vercel launch.
            </h2>
          </div>
          <div className="rounded-[8px] bg-white p-7 shadow-sm shadow-black/5">
            <p className="leading-8 text-[#5f534b]">
              Connect this repository to Vercel, add the domain
              wakawaka.coffee, and update the contact links, menu, and pickup
              details as the brand becomes final.
            </p>
            <a
              className="mt-7 inline-flex rounded-full bg-[#1f1a17] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3d312a]"
              href="mailto:hello@wakawaka.coffee"
            >
              hello@wakawaka.coffee
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 bg-[#17120f] px-5 py-8 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-semibold tracking-[0.14em]">WAKAWAKA COFFEE</p>
          <p className="text-sm text-white/60">
            wakawaka.coffee - fresh coffee, roasted with care.
          </p>
        </div>
      </footer>
    </main>
  );
}
