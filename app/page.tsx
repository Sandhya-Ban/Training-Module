"use client";

import { useEffect, useState } from "react";

type Resource = {
  t: "yt" | "doc" | "art" | "gh";
  l: string;
  u: string;
};

type Day = {
  phase: "pre" | "main";
  num: string;
  icon: string;
  color: string;
  bg: string;
  title: string;
  subtitle: string;
  topics: string[];
  resources: Resource[];
  task: string;
  outcomes: string[];
};

/* KEEP YOUR FULL ORIGINAL DATA HERE */
const all: Day[] = [
  {
    phase: "pre",
    num: "Pre",
    icon: "🌐",
    color: "#854F0B",
    bg: "#FAEEDA",
    title: "Web Foundations Crash Course",
    subtitle:
      "HTML, CSS, JavaScript basics — everything you need before Day 1",
    topics: [
      "How the internet & browsers work",
      "HTML tags, structure & semantics",
      "CSS styling, colors & fonts",
      "Flexbox layout basics",
      "JS variables, conditions & loops",
      "JS functions & arrays",
      "DOM manipulation (getElementById)",
      "VS Code setup & DevTools",
    ],
       resources: [
        { t: 'yt', l: 'HTML & CSS Full Course for Beginners — freeCodeCamp', u: 'https://www.youtube.com/watch?v=mU6anWqZJcc' },
        { t: 'yt', l: 'JavaScript Tutorial for Beginners — Programming with Mosh', u: 'https://www.youtube.com/watch?v=W6NZfCO5SIk' },
        { t: 'yt', l: 'How the Internet Works in 5 Minutes', u: 'https://www.youtube.com/watch?v=7_LPdttKXPc' },
        { t: 'doc', l: 'MDN — Getting started with the Web', u: 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web' },
        { t: 'art', l: 'javascript.info — The JavaScript Tutorial', u: 'https://javascript.info/' },
        { t: 'art', l: 'freeCodeCamp — Responsive Web Design Cert', u: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' }
      ],
    task:
      "Build a personal bio page using HTML & CSS and add a button click alert.",
    outcomes: [
      "Understands browsers",
      "Writes HTML/CSS confidently",
      "Uses JavaScript events",
      "Ready to start React",
    ],
  },

  {
    phase: "main",
    num: "D1",
    icon: "⚡",
    color: "#533AB7",
    bg: "#EEEDFE",
    title: "Modern JavaScript (ES6+) for React",
    subtitle:
      "Arrow functions, destructuring, async/await — the JS React uses",
    topics: [
      "Arrow functions",
      "Destructuring",
      "Spread & Rest",
      "Template literals",
      "map / filter / reduce",
      "Modules",
      "Promises",
      "async / await",
    ],
   resources: [
        { t: 'yt', l: 'JavaScript ES6+ Crash Course — freeCodeCamp', u: 'https://www.youtube.com/watch?v=NCwa_xi0Uuc' },
        { t: 'yt', l: 'Async JS — Promises & Async/Await — Traversy Media', u: 'https://www.youtube.com/watch?v=PoRJizFvM7s' },
        { t: 'doc', l: 'MDN — JavaScript Guide (ES6)', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
        { t: 'art', l: 'ES6 Features — es6-features.org', u: 'http://es6-features.org/' },
        { t: 'art', l: 'javascript.info — Promises & async/await', u: 'https://javascript.info/async' }
      ],
    task: "Fetch users from API and render cards using map().",
    outcomes: [
      "Writes modern JS",
      "Uses APIs",
      "Uses array methods",
      "Ready for React",
    ],
  },

  {
    phase: "main",
    num: "D2",
    icon: "⚛",
    color: "#185FA5",
    bg: "#E6F1FB",
    title: "React.js Core Fundamentals",
    subtitle: "Components, JSX, props, state — your first React app",
    topics: [
      "What is React",
      "JSX",
      "Functional components",
      "Props",
      "useState",
      "useEffect",
      "Conditional rendering",
      "Lists & keys",
    ],
   resources: [
        { t: 'yt', l: 'React JS Full Course for Beginners — freeCodeCamp', u: 'https://www.youtube.com/watch?v=bMknfKXIFA8' },
        { t: 'yt', l: 'React Hooks Explained — Traversy Media', u: 'https://www.youtube.com/watch?v=TNhaISOUy6Q' },
        { t: 'doc', l: 'Official React Docs — react.dev/learn', u: 'https://react.dev/learn' },
        { t: 'art', l: 'React Tutorial — W3Schools', u: 'https://www.w3schools.com/react/' },
        { t: 'gh', l: 'awesome-react — resources & examples', u: 'https://github.com/enaqx/awesome-react' }
      ],
    task: "Build a User Card List app with toggle buttons.",
    outcomes: [
      "Builds components",
      "Uses props",
      "Uses state",
      "Uses effects",
    ],
  },

  {
    phase: "main",
    num: "D3",
    icon: "🧩",
    color: "#993556",
    bg: "#FBEAF0",
    title: "Advanced React — Routing & State",
    subtitle: "Multi-page apps, Context API, forms, reusable hooks",
    topics: [
      "React Router",
      "useNavigate",
      "useParams",
      "Context API",
      "Forms",
      "Validation",
      "Custom hooks",
      "Patterns",
    ],
    resources: [
        { t: 'yt', l: 'React Router 6 Tutorial — Net Ninja', u: 'https://www.youtube.com/watch?v=aZGzwEjZrXc' },
        { t: 'yt', l: 'React Context API — Codevolution', u: 'https://www.youtube.com/watch?v=CI7EYWmRDJE' },
        { t: 'doc', l: 'React Router Docs — reactrouter.com', u: 'https://reactrouter.com/en/main' },
        { t: 'art', l: 'useContext Deep Dive — Dmitri Pavlutin', u: 'https://dmitripavlutin.com/react-context-and-usecontext/' },
        { t: 'gh', l: 'React Patterns — reactpatterns.com', u: 'https://reactpatterns.com/' }
      ],
    task: "Build Home, About, Users pages with Navbar.",
    outcomes: [
      "Uses routing",
      "Uses global state",
      "Reusable hooks",
      "Better architecture",
    ],
  },

  {
    phase: "main",
    num: "D4",
    icon: "▲",
    color: "#533AB7",
    bg: "#EEEDFE",
    title: "Next.js 14 Fundamentals",
    subtitle: "App Router, layouts, API routes, server components",
    topics: [
      "Next.js intro",
      "App Router",
      "File routing",
      "Layouts",
      "Server components",
      "Client components",
      "next/link",
      "API routes",
    ],
     resources: [
        { t: 'yt', l: 'Next.js 14 Full Course — freeCodeCamp', u: 'https://www.youtube.com/watch?v=ZVnjOPwW4ZA' },
        { t: 'yt', l: 'Next.js App Router Tutorial — Vercel', u: 'https://www.youtube.com/watch?v=gSSsZReIFRk' },
        { t: 'doc', l: 'Official Next.js Docs — nextjs.org/docs', u: 'https://nextjs.org/docs' },
        { t: 'doc', l: 'Next.js Learn Course — nextjs.org/learn', u: 'https://nextjs.org/learn' },
        { t: 'art', l: 'Next.js vs React — when to use which', u: 'https://www.robinwieruch.de/next-js-vs-react/' }
      ],
    task: "Create routes: /, /about, /dashboard.",
    outcomes: [
      "Uses routing",
      "Layouts",
      "API routes",
      "Understands Next.js",
    ],
  },

  {
    phase: "main",
    num: "D5",
    icon: "🎨",
    color: "#854F0B",
    bg: "#FAEEDA",
    title: "Styling — Tailwind CSS & shadcn/ui",
    subtitle: "Build premium responsive interfaces",
    topics: [
      "Tailwind CSS",
      "Responsive design",
      "Dark mode",
      "shadcn/ui",
      "Buttons",
      "Cards",
      "Icons",
      "Animations",
    ],
     resources: [
        { t: 'yt', l: 'Tailwind CSS Full Tutorial — Traversy Media', u: 'https://www.youtube.com/watch?v=dFgzHOX84xQ' },
        { t: 'yt', l: 'shadcn/ui Complete Guide', u: 'https://www.youtube.com/watch?v=7MKEOfSP2s4' },
        { t: 'doc', l: 'Tailwind CSS Docs — tailwindcss.com', u: 'https://tailwindcss.com/docs' },
        { t: 'doc', l: 'shadcn/ui Docs — ui.shadcn.com', u: 'https://ui.shadcn.com/' },
        { t: 'art', l: 'Framer Motion — Getting Started', u: 'https://www.framer.com/motion/introduction/' }
      ],
    task: "Style your project beautifully and add dark mode.",
    outcomes: [
      "Responsive UI",
      "Modern design",
      "Dark mode",
      "Animations",
    ],
  },

  {
    phase: "main",
    num: "D6",
    icon: "🔐",
    color: "#A32D2D",
    bg: "#FCEBEB",
    title: "Authentication with NextAuth.js",
    subtitle: "Login flows, sessions, protected routes",
    topics: [
      "NextAuth",
      "Credentials",
      "JWT",
      "Sessions",
      "Middleware",
      "Logout",
      "Roles",
    ],
   resources: [
        { t: 'yt', l: 'NextAuth.js v5 Full Guide — Josh tried coding', u: 'https://www.youtube.com/watch?v=1MTyCBfT4Ao' },
        { t: 'yt', l: 'Next.js Authentication — Dave Gray', u: 'https://www.youtube.com/watch?v=w2h54xz6Ndw' },
        { t: 'doc', l: 'NextAuth.js Docs — authjs.dev', u: 'https://authjs.dev/getting-started' },
        { t: 'art', l: 'Protected Routes in Next.js — guide', u: 'https://www.fusionauth.io/blog/nextjs-and-nextauth' },
        { t: 'gh', l: 'NextAuth.js Example App', u: 'https://github.com/nextauthjs/next-auth-example' }
      ],
    task: "Build login page and protect dashboard.",
    outcomes: [
      "Login system",
      "Protected routes",
      "Sessions",
      "Role access",
    ],
  },
     {
  phase: "main",
  num: "D7",
  icon: "🐘",
  color: "#336791",
  bg: "#EAF3FB",
  title: "PostgreSQL Fundamentals & Database Integration",
  subtitle: "Learn PostgreSQL, queries, schema design, and connect with Next.js apps",
  topics: [
    "Introduction to PostgreSQL",
    "Installing PostgreSQL",
    "Databases & Tables",
    "CRUD Operations",
    "Primary & Foreign Keys",
    "Joins & Relationships",
    "Indexes",
    "Connect PostgreSQL with Next.js",
  ],
  resources: [
    {
      t: "yt",
      l: "PostgreSQL Full Course for Beginners — freeCodeCamp",
      u: "https://www.youtube.com/watch?v=qw--VYLpxG4",
    },
    {
      t: "yt",
      l: "PostgreSQL Tutorial — Programming with Mosh",
      u: "https://www.youtube.com/watch?v=SpfIwlAYaKk",
    },
    {
      t: "doc",
      l: "Official PostgreSQL Documentation",
      u: "https://www.postgresql.org/docs/",
    },
    {
      t: "art",
      l: "SQLBolt — Learn SQL Interactively",
      u: "https://sqlbolt.com/",
    },
    {
      t: "gh",
      l: "Next.js + PostgreSQL Example Project",
      u: "https://github.com/vercel/nextjs-postgres-nextauth-tailwindcss-template",
    },
  ],
  task: "Create a PostgreSQL database, build a users table, and connect it with your Next.js project.",
  outcomes: [
    "Understands PostgreSQL basics",
    "Writes SQL queries",
    "Designs database tables",
    "Connects DB with Next.js",
  ],
},

  {
  phase: "main",
  num: "D8",
  icon: "🏆",
  color: "#0F6E56",
  bg: "#E1F5EE",
  title: "Final Project — Admin Dashboard + Auth + PostgreSQL",
  subtitle: "Build a production-ready full stack app with database operations and deploy live",
  topics: [
    "Login & Signup",
    "Protected Dashboard",
    "Stats Cards",
    "Users Table",
    "Search & Filters",
    "CRUD Operations",
    "PostgreSQL Integration",
    "Deploy to Production",
  ],
  resources: [
    {
      t: "yt",
      l: "Build Admin Dashboard Next.js 14 — JS Mastery",
      u: "https://www.youtube.com/watch?v=FkowOdMjvYo",
    },
    {
      t: "yt",
      l: "Next.js + PostgreSQL Full Stack Project",
      u: "https://www.youtube.com/watch?v=1hPgX2w4b4M",
    },
    {
      t: "doc",
      l: "Vercel Deployment Docs",
      u: "https://vercel.com/docs/frameworks/nextjs",
    },
    {
      t: "doc",
      l: "PostgreSQL Documentation",
      u: "https://www.postgresql.org/docs/",
    },
    {
      t: "gh",
      l: "Next.js + PostgreSQL + NextAuth Starter",
      u: "https://github.com/vercel/nextjs-postgres-nextauth-tailwindcss-template",
    },
  ],
  task: "Build and deploy an Admin Dashboard with authentication, PostgreSQL database, and full CRUD operations.",
  outcomes: [
    "Builds full stack project",
    "Uses authentication",
    "Performs CRUD operations",
    "Works with PostgreSQL",
    "Production ready app",
    "Portfolio ready project",
  ],
},

];

export default function Page() {
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [dark, setDark] = useState(false);

  const d = all[cur];
  const pct = Math.round((done.length / all.length) * 100);

  useEffect(() => {
    const savedDone = localStorage.getItem("done");
    const savedTheme = localStorage.getItem("theme");

    if (savedDone) setDone(JSON.parse(savedDone));
    if (savedTheme === "dark") setDark(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("done", JSON.stringify(done));
  }, [done]);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleDone = (i: number) => {
    setDone((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  return (
    <div
      className={`min-h-screen transition-all duration-700 ${
        dark
          ? "bg-[#06110c] text-white"
          : "bg-gradient-to-br from-[#f6fff9] via-white to-[#eefaf2] text-slate-900"
      }`}
    >
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-green-400/10 blur-[130px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-[350px] h-[350px] bg-teal-400/10 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-emerald-500 font-semibold">
              Training Program
            </p>
            <h1 className="text-1xl md:text-4xl font-black mt-2 tracking-tight bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 bg-clip-text text-transparent">
              SAMRIDDHI ANVESHANA
            </h1>
          </div>

          <button
            onClick={() => setDark(!dark)}
            className={`px-5 py-3 rounded-2xl font-semibold border transition-all duration-300 hover:scale-105 ${
              dark
                ? "bg-white/10 border-white/10 hover:bg-white/20"
                : "bg-white border-slate-200 hover:shadow-xl"
            }`}
          >
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* Hero */}
    <div className="mt-10 grid lg:grid-cols-[1.3fr_0.7fr] gap-6">
  {/* Left Card */}
  <div
    className={`relative overflow-hidden rounded-3xl p-8 border shadow-2xl ${
      dark
        ? "bg-white/5 border-white/10"
        : "bg-white/80 border-white backdrop-blur-xl"
    }`}
  >
  

    {/* Optional Dark Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent" />

    {/* Content */}
    <div className="relative z-10">
      <h2 className="mt-4 text-3xl md:text-3xl font-black leading-tight">
        Fresher Onboarding Program
      </h2>

      <p className="mt-4 text-slate-500 dark:text-slate-300 text-lg">
        Learn Web Foundations, React.js, Next.js, Tailwind CSS, Authentication,
        and Build Real Projects.
      </p>

      {/* Progress */}
      <div className="mt-8">
        <div
          className={`h-4 rounded-full overflow-hidden ${
            dark ? "bg-white/10" : "bg-slate-200"
          }`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-300">
            {done.length} / {all.length} Completed
          </span>
          <span className="font-bold text-emerald-500">{pct}%</span>
        </div>
      </div>
    </div>
  </div>

  {/* Right Card */}
  <div
    className={`relative overflow-hidden rounded-3xl p-6 border shadow-xl ${
      dark
        ? "bg-white/5 border-white/10"
        : "bg-gradient-to-br from-white to-emerald-50 border-white"
    }`}
  >
    {/* Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center opacity-10"
      style={{
        backgroundImage: "url('/stats-bg.jpg')",
      }}
    />

    <div className="relative z-10">
      <h3 className="text-xl font-bold">Program Includes</h3>

      <div className="mt-6 space-y-4">
        {[
          "1 Foundation Day",
          "7 Main Training Days",
          "Projects & Tasks",
          "Resources & Practice",
          "Dark Mode UI",
          "Deployment Ready",
        ].map((item, i) => (
          <div
            key={i}
            className={`p-4 rounded-2xl border ${
              dark
                ? "bg-white/5 border-white/10"
                : "bg-white border-slate-100"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  </div>
</div>
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {all.map((item, i) => (
            <button
              key={i}
              onClick={() => setCur(i)}
              className={`px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                i === cur
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xl scale-105"
                  : done.includes(i)
                  ? dark
                    ? "bg-white/10 text-emerald-400"
                    : "bg-white text-emerald-600 shadow"
                  : dark
                  ? "bg-white/5 hover:bg-white/10"
                  : "bg-white hover:shadow-lg"
              }`}
            >
              {item.num}
            </button>
          ))}
        </div>

        {/* Main Course Card */}
        <div
          className={`mt-10 rounded-[28px] p-6 md:p-8 border shadow-2xl ${
            dark
              ? "bg-white/5 border-white/10"
              : "bg-white/90 border-white backdrop-blur-xl"
          }`}
        >
          {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between gap-6">
  <div className="flex gap-4">
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
      style={{ background: d.bg }}
    >
      {d.icon}
    </div>

    <div>
      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
        {d.phase === "pre" ? "Pre Course Foundation" : "Main Track"}
      </span>

      <h3 className="mt-3 text-2xl md:text-4xl font-black">
        {d.num} — {d.title}
      </h3>

      <p className="mt-2 text-slate-500 dark:text-slate-300">
        {d.subtitle}
      </p>
    </div>
  </div>

  <button
    onClick={() => toggleDone(cur)}
    className="px-4 py-2 h-fit self-start lg:self-center rounded-lg bg-[#FFD700] hover:bg-[#e6c200] text-black font-semibold text-xs shadow-md transition-all duration-300 hover:scale-105"
  >
    {done.includes(cur) ? "✓ Done" : "Complete"}
  </button>
</div>

          {/* Topics */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-8">
            {d.topics.map((topic, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  dark
                    ? "bg-white/5 border-white/10"
                    : "bg-gradient-to-br from-white to-emerald-50 border-slate-100"
                }`}
              >
                {topic}
              </div>
            ))}
          </div>

          {/* Resources */}
          <div className="mt-10">
            <h4 className="text-xl font-bold text-emerald-500 mb-4">
              Learning Resources
            </h4>

            <div className="grid md:grid-cols-2 gap-4">
              {d.resources.map((r, i) => (
                <a
                  key={i}
                  href={r.u}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-2xl border flex justify-between items-center hover:-translate-y-1 hover:shadow-xl transition-all ${
                    dark
                      ? "bg-white/5 border-white/10"
                      : "bg-white border-slate-100"
                  }`}
                >
                  <span className="font-medium text-sm">{r.l}</span>
                  <span className="text-emerald-500 font-bold">↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Task + Outcomes */}
          <div className="grid lg:grid-cols-2 gap-5 mt-10">
            <div className="rounded-3xl p-6 bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-xl">
              <p className="uppercase text-xs tracking-[0.25em] font-semibold">
                End Of Day Task
              </p>
              <p className="mt-3 text-lg font-medium">{d.task}</p>
            </div>

            <div
              className={`rounded-3xl p-6 border ${
                dark
                  ? "bg-white/5 border-white/10"
                  : "bg-white border-slate-100"
              }`}
            >
              <h4 className="font-bold text-lg mb-4">Outcomes</h4>

              <ul className="space-y-3">
                {d.outcomes.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-emerald-500">✔</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Nav */}
          <div className="mt-10 flex justify-between gap-3">
            <button
              disabled={cur === 0}
              onClick={() => setCur((v) => Math.max(0, v - 1))}
              className={`px-6 py-4 rounded-2xl font-semibold transition ${
                dark
                  ? "bg-white/5 border border-white/10 disabled:opacity-30"
                  : "bg-white shadow border disabled:opacity-30"
              }`}
            >
              ← Prev
            </button>

            {cur === all.length - 1 ? (
              <a
                href="https://vercel.com/new"
                target="_blank"
                className="px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold hover:scale-105 hover:shadow-xl transition"
              >
                Deploy ↗
              </a>
            ) : (
              <button
                onClick={() => setCur((v) => Math.min(all.length - 1, v + 1))}
                className="px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold hover:scale-105 hover:shadow-xl transition"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}