"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const tokenAddress = "waka9EpX66KokDMYiNWVkcrh6jtZCBgprkVKvJa72td";
const twitterUrl = "https://x.com/wakawakacoffee";

type Locale = "en" | "zh";

const copy = {
  en: {
    nav: ["Roasted Beans", "Token", "Cafe Plan", "Official Links"],
    follow: "Follow X",
    languageLabel: "Choose language",
    vibes: ["coffee", "solana", "meme", "wakawaka", "community"],
    tokenBadge: "$WAKAWAKA on solana",
    heroIntro: "A caffeinated Solana meme cafe powered by coffee, weird drawings, and the loud green WakaWaka signal.",
    viewToken: "View token",
    joinCommunity: "Join community",
    officialToken: "official token: WAKAWAKA on Solana",
    beansKicker: "Hand Roasted Coffee",
    beansTitle: "Freshly hand-roasted beans.",
    beansAccent: "Small batches. Direct flame.",
    beansIntro: "Every coffee is roasted by hand in small batches, from light to medium-dark.",
    beansPriceNote: "All bags 100g · Current prices shown below",
    beanLabels: ["Origin", "Grade", "Altitude", "Process", "Variety", "Roasting Method", "Roast Level", "Tasting Notes"],
    roastingMethod: "Hand-Net · Direct Flame",
    beanDisclaimer: "Small-batch roasting creates subtle variations. Tasting notes may shift with grind, water temperature, and brewing method.",
    tokenTitle: "WakaWaka Coffee is live on Solana.",
    tokenCards: ["Symbol", "Chain", "Contract", "No promise"],
    noPromise: "Meme culture only. No guarantees, no yield talk, no magic beans.",
    planKicker: "Cafe Plan",
    planTitle: "Brew the meme. Spread the signal. Keep it weird.",
    planIntro: "The official WakaWaka Coffee page collects the token address, social link, and community story in one place.",
    steps: [
      ["Meet WakaWaka", "A loud green coffee meme built around one over-caffeinated mascot and a community that refuses to stay quiet."],
      ["Find the token", "WAKAWAKA lives on Solana. Always verify the official contract address before trading."],
      ["Grow the cafe", "Memes, coffee rituals, community posts, and strange little cafe lore keep the WakaWaka signal alive."],
    ],
    linksKicker: "Official Links",
    linksTitle: "The cafe is open. Follow the green signal.",
    linksIntro: "Follow the official X account and verify the Solana token address before interacting with WAKAWAKA anywhere else.",
    checklist: "official checklist",
    contract: "Contract",
    symbol: "Symbol",
    chain: "Chain",
    officialX: "Official X",
    footer: "wakawaka.coffee - WAKAWAKA on solana",
  },
  zh: {
    nav: ["熟豆价目", "代币", "咖啡馆计划", "官方链接"],
    follow: "关注 X",
    languageLabel: "选择语言",
    vibes: ["咖啡", "Solana", "迷因", "WakaWaka", "社区"],
    tokenBadge: "$WAKAWAKA · Solana",
    heroIntro: "一个由咖啡、怪趣涂鸦和响亮绿色信号驱动的 Solana 迷因咖啡馆。",
    viewToken: "查看代币",
    joinCommunity: "加入社区",
    officialToken: "官方代币：Solana 上的 WAKAWAKA",
    beansKicker: "手工烘焙咖啡",
    beansTitle: "本期手工熟豆",
    beansAccent: "小批量，手网直火。",
    beansIntro: "每款咖啡均采用小批量手工烘焙，覆盖浅烘至中深烘焙度。",
    beansPriceNote: "统一规格 100g · 当前售价如下",
    beanLabels: ["产地", "等级", "种植海拔", "处理方式", "豆种", "烘焙方式", "烘焙度", "风味"],
    roastingMethod: "手网直火",
    beanDisclaimer: "手工烘焙存在细微批次差异；风味描述仅供冲煮参考，实际表现会随研磨、水温和萃取方式变化。",
    tokenTitle: "WakaWaka Coffee 已在 Solana 上线。",
    tokenCards: ["代币符号", "区块链", "合约地址", "没有承诺"],
    noPromise: "只谈迷因文化。不保证收益，不许诺回报，也没有魔法咖啡豆。",
    planKicker: "咖啡馆计划",
    planTitle: "冲煮迷因，传播信号，保持古怪。",
    planIntro: "WakaWaka Coffee 官方页面把代币地址、社交链接和社区故事集中在一个地方。",
    steps: [
      ["认识 WakaWaka", "一个围绕过度咖啡因吉祥物建立的响亮绿色迷因，以及一个拒绝安静的社区。"],
      ["找到官方代币", "WAKAWAKA 运行在 Solana 上。交易前请务必核对官方合约地址。"],
      ["一起经营咖啡馆", "迷因、咖啡仪式、社区内容和奇怪的小店故事，让 WakaWaka 信号持续传播。"],
    ],
    linksKicker: "官方链接",
    linksTitle: "咖啡馆已开门，跟随绿色信号。",
    linksIntro: "请关注官方 X 账号，并在任何其他平台与 WAKAWAKA 互动前核对 Solana 代币地址。",
    checklist: "官方信息核对",
    contract: "合约地址",
    symbol: "代币符号",
    chain: "区块链",
    officialX: "官方 X",
    footer: "wakawaka.coffee - Solana 上的 WAKAWAKA",
  },
} as const;

const roastedBeans = {
  en: [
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
  ],
  zh: [
    {
      name: "Lem Kaffa 瑰夏",
      origin: "埃塞俄比亚",
      region: "Lem Kaffa",
      grade: "AA级",
      altitude: "1800–2200m",
      variety: "瑰夏",
      process: "日晒",
      roast: "浅 / 浅中",
      flavors: ["佛手柑", "甜橙", "绿茶", "低酸高甜"],
      price: 88,
    },
    {
      name: "G1 绿标瑰夏",
      origin: "埃塞俄比亚",
      region: "Geisha Village · Dimma 053",
      grade: "G1绿标",
      altitude: "1966–2019m",
      variety: "Illubabor Forest 1974",
      process: "水洗",
      roast: "浅 / 浅中",
      flavors: ["花香", "红苹果", "蜜橘", "果干", "风干芒果", "焦糖"],
      price: 78,
    },
    {
      name: "花魁王",
      origin: "埃塞俄比亚",
      region: "Guji · Hambella · Buku Abel",
      grade: "G1",
      altitude: "2280m",
      variety: "Heirloom 原生品种",
      process: "水洗",
      roast: "浅 / 浅中",
      flavors: ["茉莉花", "香水柠檬", "柑橘", "雪梨汁"],
      price: 68,
    },
    {
      name: "GUJI",
      origin: "埃塞俄比亚",
      region: "Guji",
      grade: "G2",
      altitude: "1700–2000m",
      variety: "Heirloom 原生品种",
      process: "日晒",
      roast: "浅 / 浅中",
      flavors: ["柑橘", "奶油葡萄", "莓果"],
      price: 58,
    },
    {
      name: "黄波旁 · 圣保罗",
      origin: "巴西 · 圣保罗皇后庄园",
      region: "São Paulo",
      grade: "NY.2",
      altitude: "900–1200m",
      variety: "黄波旁",
      process: "日晒",
      roast: "中 / 中深",
      flavors: ["核桃", "杏仁", "黄油", "牛奶巧克力"],
      price: 58,
    },
    {
      name: "黄波旁 · Mogiana",
      origin: "巴西 · Mogiana皇后庄园",
      region: "Mogiana",
      grade: "NY.2",
      altitude: "1200–1400m",
      variety: "黄波旁",
      process: "日晒",
      roast: "中 / 中深",
      flavors: ["坚果", "香草", "巧克力"],
      price: 58,
    },
  ],
} as const;

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = copy[locale];
  const beans = roastedBeans[locale];

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("wakawaka-locale");
    if (savedLocale === "en" || savedLocale === "zh") {
      setLocale(savedLocale);
      document.documentElement.lang = savedLocale === "zh" ? "zh-CN" : "en";
    }
  }, []);

  const changeLocale = (nextLocale: Locale) => {
    setLocale(nextLocale);
    window.localStorage.setItem("wakawaka-locale", nextLocale);
    document.documentElement.lang = nextLocale === "zh" ? "zh-CN" : "en";
  };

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
          <div className="hidden items-center gap-3 text-sm font-black uppercase xl:flex">
            <a className="nav-chip pop-hover" href="#beans">
              {t.nav[0]}
            </a>
            <a className="nav-chip pop-hover" href="#token">
              {t.nav[1]}
            </a>
            <a className="nav-chip pop-hover" href="#roadmap">
              {t.nav[2]}
            </a>
            <a className="nav-chip pop-hover" href="#community">
              {t.nav[3]}
            </a>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="flex rounded-full border-[3px] border-black bg-white p-1 shadow-[3px_3px_0_#000]"
              aria-label={t.languageLabel}
              role="group"
            >
              {(["en", "zh"] as const).map((option) => (
                <button
                  className={`rounded-full px-2.5 py-1 text-xs font-black transition-colors sm:px-3 ${locale === option ? "bg-black text-[#55ff5f]" : "hover:bg-black/10"}`}
                  type="button"
                  aria-pressed={locale === option}
                  onClick={() => changeLocale(option)}
                  key={option}
                >
                  {option === "en" ? "EN" : "中文"}
                </button>
              ))}
            </div>
            <a
              className="button-pop pop-hover hidden bg-black text-[#55ff5f] sm:inline-flex"
              href={twitterUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t.follow}
            </a>
          </div>
        </nav>
      </header>

      <section id="top" className="relative">
        <div className="absolute left-[-120px] top-24 h-72 w-72 rounded-full border-[24px] border-black/10" />
        <div className="absolute bottom-[-80px] right-[-80px] h-56 w-56 rotate-12 rounded-[36px] border-[18px] border-black/10" />

        <div className="mx-auto grid min-h-[calc(100svh-69px)] max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:py-14">
          <div className="relative z-10">
            <div className="mb-6 flex flex-wrap gap-2">
              {t.vibes.map((vibe) => (
                <span className="tag" key={vibe}>
                  #{vibe}
                </span>
              ))}
            </div>

            <p className="mb-4 max-w-max -rotate-1 border-[3px] border-black bg-[#f5ff38] px-4 py-2 text-sm font-black uppercase tracking-[0.18em] shadow-[5px_5px_0_#000]">
              {t.tokenBadge}
            </p>
            <h1 className="max-w-3xl text-[clamp(3.7rem,9.5vw,8rem)] font-black leading-[0.88] tracking-normal">
              WAKA
              <br />
              WAKA
              <br />
              COFFEE
            </h1>
            <p className="mt-6 max-w-2xl border-l-[6px] border-black pl-5 text-xl font-bold leading-8 sm:text-2xl">
              {t.heroIntro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="button-pop pop-hover bg-[#f5ff38] text-black" href="#token">
                {t.viewToken}
              </a>
              <a className="button-pop pop-hover bg-white text-black" href={twitterUrl}
                target="_blank"
                rel="noreferrer">
                {t.joinCommunity}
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
                alt={locale === "zh" ? "亮绿色背景上的 WakaWaka 手绘角色" : "WakaWaka hand-drawn characters on a bright green background"}
                fill
                priority
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mx-auto mt-5 max-w-xl rounded-full border-[3px] border-black bg-white px-5 py-3 text-center text-sm font-black uppercase shadow-[6px_6px_0_#000]">
              {t.officialToken}
            </div>
          </div>
        </div>
      </section>

      <section id="beans" className="scroll-mt-16 border-t-[5px] border-black bg-[#fff8e8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="kicker bg-[#ff7ad9] text-black">{t.beansKicker}</p>
              <h2 className="mt-5 max-w-4xl text-4xl font-black leading-none sm:text-6xl">
                {t.beansTitle}
                <span className="mt-2 block text-[#24952c]">{t.beansAccent}</span>
              </h2>
            </div>
            <div className="border-l-[6px] border-black pl-5 text-lg font-bold leading-7">
              <p>{t.beansIntro}</p>
              <p className="mt-2 text-sm font-black uppercase tracking-[0.12em]">
                {t.beansPriceNote}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {beans.map((bean, index) => (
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
                    <dt className="coffee-label">{t.beanLabels[0]}</dt>
                    <dd className="coffee-value">{bean.origin}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">{t.beanLabels[1]}</dt>
                    <dd className="coffee-value">{bean.grade}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">{t.beanLabels[2]}</dt>
                    <dd className="coffee-value">{bean.altitude}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">{t.beanLabels[3]}</dt>
                    <dd className="coffee-value">{bean.process}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="coffee-label">{t.beanLabels[4]}</dt>
                    <dd className="coffee-value">{bean.variety}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">{t.beanLabels[5]}</dt>
                    <dd className="coffee-value">{t.roastingMethod}</dd>
                  </div>
                  <div>
                    <dt className="coffee-label">{t.beanLabels[6]}</dt>
                    <dd className="coffee-value">{bean.roast}</dd>
                  </div>
                </dl>

                <div className="mt-5 border-t-[3px] border-black pt-5">
                  <p className="coffee-label">{t.beanLabels[7]}</p>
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
            {t.beanDisclaimer}
          </p>
        </div>
      </section>

      <section id="token" className="border-y-[5px] border-black bg-black py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="kicker bg-[#55ff5f] text-black">{t.nav[1]}</p>
            <h2 className="mt-5 text-4xl font-black leading-none sm:text-6xl">
              {t.tokenTitle}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card-pop bg-[#55dd58] text-black">
              <h3 className="card-title">{t.tokenCards[0]}</h3>
              <p className="card-body">WAKAWAKA</p>
            </div>
            <div className="card-pop bg-white text-black">
              <h3 className="card-title">{t.tokenCards[1]}</h3>
              <p className="card-body">Solana</p>
            </div>
            <div className="card-pop bg-[#f5ff38] text-black">
              <h3 className="card-title">{t.tokenCards[2]}</h3>
              <p className="card-body break-all font-mono text-sm">{tokenAddress}</p>
            </div>
            <div className="card-pop bg-[#ff7ad9] text-black">
              <h3 className="card-title">{t.tokenCards[3]}</h3>
              <p className="card-body">{t.noPromise}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="bg-[#f5ff38] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="kicker bg-white text-black">{t.planKicker}</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-black leading-none sm:text-6xl">
                {t.planTitle}
              </h2>
            </div>
            <p className="max-w-md text-lg font-bold leading-7">
              {t.planIntro}
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {t.steps.map((step, index) => (
              <article className="card-pop bg-[#55dd58]" key={step[0]}>
                <span className="mb-7 inline-flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-black bg-white text-xl font-black">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="card-title">{step[0]}</h3>
                <p className="card-body">{step[1]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="community" className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="kicker bg-[#55dd58] text-black">{t.linksKicker}</p>
            <h2 className="mt-5 text-4xl font-black leading-none sm:text-6xl">
              {t.linksTitle}
            </h2>
            <p className="mt-6 max-w-2xl text-xl font-bold leading-8">
              {t.linksIntro}
            </p>
          </div>
          <div className="rotate-1 border-[5px] border-black bg-[#55dd58] p-6 shadow-[14px_14px_0_#000]">
            <p className="text-sm font-black uppercase tracking-[0.18em]">
              {t.checklist}
            </p>
            <ul className="mt-5 space-y-4 text-xl font-black">
              <li className="break-all">{t.contract}: {tokenAddress}</li>
              <li>{t.symbol}: WAKAWAKA</li>
              <li>{t.chain}: Solana</li>
              <li>
                {t.officialX}:{" "}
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
          <p>{t.footer}</p>
        </div>
      </footer>
    </main>
  );
}
