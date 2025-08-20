"use client";

import React from "react";
import Link from "next/link";
import { Search, LogOut, ChevronRight, Lock, ChevronDown } from "lucide-react";

// --------------- UTIL ---------------
function classNames(...c: (string | undefined | false)[]) {
  return c.filter(Boolean).join(" ");
}

// --------------- MOCK DATA ---------------
const top10 = Array.from({ length: 10 }).map((_, i) => ({
  id: `top${i + 1}`,
  title: [
    "A.I Channel se Kamai?",
    "PM Surya Ghar 300 Unit Free",
    "YouTube Shorts se Kamaye",
    "Health Tips",
    "Start YouTube Channel",
    "Instagram Growth",
    "Govt Schemes",
    "Startup Grants",
    "Side Hustles",
    "Tax Saving Basics",
  ][i],
  locked: [false, false, true, true, false, true, false, true, false, true][i],
  bg: [
    "from-red-600 to-red-400",
    "from-orange-600 to-amber-400",
    "from-zinc-900 to-zinc-800",
    "from-sky-700 to-sky-400",
    "from-rose-700 to-rose-500",
    "from-purple-700 to-fuchsia-500",
    "from-emerald-700 to-lime-500",
    "from-indigo-700 to-indigo-500",
    "from-cyan-700 to-cyan-500",
    "from-pink-700 to-pink-500",
  ][i],
}));

const rows: {
  title: string;
  items: { id: string; title: string; locked?: boolean; bg: string }[];
}[] = [
  {
    title: "Youtube",
    items: Array.from({ length: 12 }).map((_, i) => ({
      id: `yt${i}`,
      title: [
        "Subscriber Kaise Badhaye",
        "Shorts Viral Tricks",
        "First Income Limit",
        "Channel Banaye",
        "1.4B Views Secrets",
        "YT Video se A.I.",
        "Kids Song A.I.",
        "Thumbnails that Click",
        "Hook Writing",
        "Retention 60%+",
        "Monetization Setup",
        "SEO for Videos",
      ][i],
      locked: [false, true, true, false, false, true, true, false, false, true, false, true][i],
      bg: [
        "from-red-700 to-red-500",
        "from-rose-700 to-rose-500",
        "from-orange-600 to-amber-400",
        "from-zinc-900 to-zinc-800",
        "from-blue-700 to-blue-500",
        "from-purple-700 to-fuchsia-500",
        "from-pink-700 to-pink-500",
        "from-emerald-700 to-lime-500",
        "from-indigo-700 to-indigo-500",
        "from-cyan-700 to-cyan-500",
        "from-stone-700 to-stone-500",
        "from-sky-700 to-sky-500",
      ][i],
    })),
  },
  {
    title: "Sarkari Services",
    items: Array.from({ length: 10 }).map((_, i) => ({
      id: `gov${i}`,
      title: [
        "PAN Apply Online",
        "Aadhaar Update",
        "PM-Kisan Status",
        "E-Shram Card",
        "Driving License",
        "Voter ID Link",
        "MSME Udyam",
        "Passport Renewal",
        "PMEGP Loan",
        "Jan Dhan Account",
      ][i],
      locked: [true, false, false, true, true, false, true, false, true, false][i],
      bg: [
        "from-amber-700 to-yellow-500",
        "from-sky-700 to-sky-500",
        "from-lime-700 to-emerald-500",
        "from-indigo-700 to-indigo-500",
        "from-slate-700 to-slate-500",
        "from-cyan-700 to-cyan-500",
        "from-emerald-700 to-teal-500",
        "from-zinc-900 to-zinc-800",
        "from-rose-700 to-rose-500",
        "from-stone-700 to-stone-500",
      ][i],
    })),
  },
];

// --------------- UI ATOMS ---------------
const Container: React.FC<React.PropsWithChildren> = ({ children }) => (
  <div className="mx-auto w-full max-w-screen-xl px-4 md:px-6">{children}</div>
);

const Logo = () => (
  <div className="text-white font-semibold tracking-wide text-xl">
    <span className="inline-block align-middle">seekho</span>
  </div>
);

const NavBar = () => (
  <div className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur">
    <Container>
      <div className="flex h-14 items-center justify-between">
        <div className="flex items-center gap-6">
          <Logo />
          <nav className="hidden md:flex items-center gap-5 text-sm text-zinc-300">
            <Link className="hover:text-white transition" href="/">
              Home
            </Link>
            <div className="group relative">
              <button className="flex items-center gap-1 hover:text-white transition">
                Category <ChevronDown size={16} />
              </button>
              <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 transition pointer-events-none group-hover:pointer-events-auto absolute left-0 mt-2 w-56 rounded-xl border border-white/10 bg-zinc-900 p-2 shadow-xl">
                {["Youtube", "Sarkari Services", "Business", "Finance", "Career"].map((c) => (
                  <Link
                    key={c}
                    href="/explore"
                    className="block rounded-lg px-3 py-2 text-zinc-300 hover:bg-white/5 hover:text-white"
                  >
                    {c}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-300">
            <Search size={16} />
            <input
              className="w-40 bg-transparent outline-none placeholder:text-zinc-500"
              placeholder="Search"
            />
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-200 hover:bg-white/10">
            Logout <LogOut size={16} />
          </button>
        </div>
      </div>
    </Container>
  </div>
);

const SectionHeader: React.FC<{ title: string; href?: string }> = ({ title, href }) => (
  <div className="mb-3 flex items-center justify-between">
    <h2 className="text-2xl font-semibold text-white">{title}</h2>
    {href && (
      <Link
        href={href}
        className="group flex items-center gap-1 text-sm text-zinc-300 hover:text-white"
      >
        View All <ChevronRight size={16} className="transition group-hover:translate-x-0.5" />
      </Link>
    )}
  </div>
);

const LockBadge = ({ small = false }: { small?: boolean }) => (
  <div
    className={classNames(
      "pointer-events-none absolute z-20 flex items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur",
      small ? "left-1/2 top-1 -translate-x-1/2 h-6 w-6" : "left-2 top-2 h-7 w-7",
    )}
  >
    <Lock size={small ? 14 : 16} />
  </div>
);

// --------------- CARDS ---------------
const Top10Card: React.FC<{ i: number; title: string; locked?: boolean; bg: string }> = ({
  i,
  title,
  locked,
  bg,
}) => (
  <div className="relative h-[260px] w-[180px] shrink-0 snap-start">
    {/* Big index number */}
    <div className="pointer-events-none absolute -left-6 -top-8 select-none text-[160px] font-black leading-none text-white/10">
      {i}
    </div>
    <div
      className={classNames(
        "relative z-10 h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-3 text-white shadow-lg",
        bg,
      )}
    >
      {locked && <LockBadge />}
      <div className="mt-auto flex h-full items-end">
        <h3 className="line-clamp-3 text-lg font-semibold drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]">
          {title}
        </h3>
      </div>
    </div>
  </div>
);

const EpisodeCard: React.FC<{ title: string; locked?: boolean; bg: string }> = ({
  title,
  locked,
  bg,
}) => (
  <div
    className={classNames(
      "relative h-[220px] w-[150px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-3 text-white shadow-md snap-start",
      bg,
    )}
  >
    {locked && <LockBadge small />}
    <div className="mt-auto flex h-full items-end">
      <h4 className="line-clamp-3 text-base font-semibold drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]">
        {title}
      </h4>
    </div>
  </div>
);

const RowScroller: React.FC<React.PropsWithChildren> = ({ children }) => (
  <div className="no-scrollbar -mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-1 [scrollbar-color:transparent_transparent]">
    {children}
    <style>{`
      .no-scrollbar::-webkit-scrollbar{display:none}
      .no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}
    `}</style>
  </div>
);

// --------------- PAGE ---------------
export default function SeekhoHomeReplica() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-200">
      <NavBar />

      <Container>
        {/* Top10 Section */}
        <section className="pt-6 md:pt-8">
          <SectionHeader title="Seekho Top 10" />
          <RowScroller>
            {top10.map((item, idx) => (
              <Top10Card
                key={item.id}
                i={idx + 1}
                title={item.title}
                locked={item.locked}
                bg={item.bg}
              />
            ))}
          </RowScroller>
        </section>

        {/* Other Rows */}
        {rows.map((row) => (
          <section key={row.title} className="pt-8 md:pt-10">
            <SectionHeader title={row.title} href="/explore" />
            <RowScroller>
              {row.items.map((it) => (
                <EpisodeCard key={it.id} title={it.title} locked={it.locked} bg={it.bg} />
              ))}
            </RowScroller>
          </section>
        ))}

        <footer className="mt-14 border-t border-white/10 py-8 text-sm text-zinc-400">
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <div className="text-white">seekho</div>
              <p className="mt-2 max-w-xs">
                Short, practical video series that help you get things done in real life.
              </p>
            </div>
            <div>
              <div className="mb-2 text-white">Categories</div>
              <ul className="space-y-1">
                {["Youtube", "Sarkari Services", "Business", "Finance", "Career"].map((c) => (
                  <li key={c}>
                    <Link href="/explore" className="hover:text-white">
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-2 text-white">Company</div>
              <ul className="space-y-1">
                {["Blogs", "Team", "Policies", "Contact"].map((c) => (
                  <li key={c}>
                    <Link href="/" className="hover:text-white">
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 text-xs">
            © {new Date().getFullYear()} Seekho Replica — for demo purposes.
          </div>
        </footer>
      </Container>
    </div>
  );
}
