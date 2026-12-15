import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, BriefcaseBusiness, Code, Mail, MapPin, Menu, Moon, Sun, X } from 'lucide-react'
import NetworkField from './components/NetworkField'
import Cover from './components/Cover'
import {
  career,
  contact,
  credentials,
  developing,
  established,
  projects,
  services,
  sideWork,
  site,
  studio,
  type Project,
  type SkillGroup,
} from './content'

const nav = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#work', label: 'Work' },
  { href: '#studio', label: 'Studio' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Studio />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

/* ------------------------------------------------------------------ header */

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a1024' : '#f2f4fa')
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [dark])
  return [dark, () => setDark((d) => !d)] as const
}

function Header() {
  const [dark, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-glass backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-[15px] font-bold tracking-tight">
          Shawal<span className="text-cyan">.</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] text-muted md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            onClick={toggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid size-10 place-items-center rounded-full text-muted hover:bg-raised hover:text-ink"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-full text-muted hover:bg-raised hover:text-ink md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="space-y-1 px-5 pb-5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 text-lg hover:bg-raised">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

/* -------------------------------------------------------------------- hero */

function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] as const } }

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16">
      <NetworkField />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_15%_20%,color-mix(in_srgb,var(--violet)_20%,transparent),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-20">
        <motion.p {...rise(0)} className="text-[15px] text-muted">
          {site.name}
        </motion.p>
        <motion.h1
          {...rise(0.08)}
          className="mt-4 max-w-[14ch] font-display text-[clamp(2.6rem,7.2vw,5.6rem)] font-bold leading-[1.02] tracking-[-0.02em]"
        >
          Building Digital Experiences That Matter.
        </motion.h1>
        <motion.p {...rise(0.2)} className="measure mt-7 text-lg text-muted sm:text-xl">
          Technology professional exploring the intersection of creative web development, automation, cybersecurity and
          digital entrepreneurship.
        </motion.p>
        <motion.div {...rise(0.3)} className="mt-10 flex flex-wrap gap-3">
          <a href="#work" className="rounded-full bg-cyan px-6 py-3 font-semibold text-[#0a1024] hover:brightness-110">
            Explore My Work
          </a>
          <a href="#contact" className="rounded-full border border-line bg-glass px-6 py-3 font-semibold backdrop-blur hover:border-cyan">
            Let&apos;s Collaborate
          </a>
          <a
            href={contact.github}
            className="inline-flex items-center gap-2 rounded-full px-2 py-3 font-semibold text-muted hover:text-ink sm:px-5"
          >
            <Code size={18} aria-hidden /> View GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ shared */

function SectionHead({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="mb-12">
      <h2 id={id} className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-tight tracking-[-0.01em]">
        {title}
      </h2>
      {intro && <p className="measure mt-4 text-muted">{intro}</p>}
    </div>
  )
}

function Section({ id, children, tint }: { id: string; children: ReactNode; tint?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`py-24 sm:py-32 ${tint ? 'bg-surface/50' : ''}`}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------------- about */

function About() {
  return (
    <Section id="about">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHead id="about-h" title="From running city-scale systems to building products" />
          <div className="measure space-y-5 text-muted">
            <p>
              I’m a PEC-registered Computer Systems Engineer. Since 2018 I’ve worked at the Punjab Safe Cities Authority, where
              I started in network and security operations and now manage a city’s Smart Safe City operations.
            </p>
            <p>
              That work taught me what reliable technology looks like when people depend on it every hour of the day:
              clear monitoring, fast escalation, good documentation and teams that know exactly what to do.
            </p>
            <p>
              Alongside it I’ve taught networking and cybersecurity online since 2019, and designed for clients on Fiverr
              since 2016. Now I’m bringing those threads together to build independent web products under{' '}
              <span className="text-ink">{site.studio}</span>: small, fast, useful things on the web, starting with games and
              creator tools.
            </p>
          </div>

          <h3 className="mt-12 font-display text-lg font-semibold">Credentials</h3>
          <ul className="mt-4 space-y-2.5">
            {credentials.map((c) => (
              <li key={c} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Career at PSCA</h3>
          <ol className="relative mt-6 border-l border-line">
            {career.map((c) => (
              <li key={c.period} className="relative pb-8 pl-7 last:pb-0">
                <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-violet ring-4 ring-bg" />
                <p className="text-sm text-muted">{c.period}</p>
                <p className="mt-0.5 font-semibold">{c.title}</p>
                <p className="text-[15px] text-muted">{c.org}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-12 font-display text-lg font-semibold">Alongside</h3>
          <ul className="mt-4 space-y-3">
            {sideWork.map((s) => (
              <li key={s.text}>
                <p className="text-sm text-muted">{s.period}</p>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

/* --------------------------------------------------------------- expertise */

function SkillColumn({ groups, accent }: { groups: SkillGroup[]; accent: 'cyan' | 'violet' }) {
  return (
    <div className="space-y-8">
      {groups.map((g) => (
        <div key={g.name}>
          <h4 className="font-semibold">{g.name}</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {g.items.map((i) => (
              <li
                key={i}
                className={`rounded-full border px-3 py-1 text-[15px] ${
                  accent === 'cyan' ? 'border-cyan/40 bg-cyan/10' : 'border-dashed border-violet/50 bg-violet/5'
                }`}
              >
                {i}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Expertise() {
  return (
    <Section id="expertise" tint>
      <SectionHead
        id="expertise-h"
        title="Expertise"
        intro="What I’ve done professionally for years, kept separate from what I’m actively learning and shipping now."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-surface p-7 sm:p-9">
          <h3 className="font-display text-xl font-semibold">Established</h3>
          <p className="mt-1 mb-8 text-[15px] text-muted">Backed by 8+ years of professional work and certification.</p>
          <SkillColumn groups={established} accent="cyan" />
        </div>
        <div className="rounded-3xl border border-dashed border-line p-7 sm:p-9">
          <h3 className="font-display text-xl font-semibold">Building now</h3>
          <p className="mt-1 mb-8 text-[15px] text-muted">In active use on the projects below, and growing with each release.</p>
          <SkillColumn groups={developing} accent="violet" />
        </div>
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------- work */

function Work() {
  const [active, setActive] = useState<Project | null>(null)

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active])

  return (
    <Section id="work">
      <SectionHead id="work-h" title="Featured work" intro="Only shipped, working projects appear here. Everything else is in the studio roadmap below." />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.slug} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-cyan/60">
            <button onClick={() => setActive(p)} className="block overflow-hidden text-left" aria-label={`Open details for ${p.name}`}>
              <img
                src={asset(p.thumb)}
                alt={p.thumbAlt}
                width={1200}
                height={675}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <StatusPill status={p.status} />
              </div>
              <p className="mt-3 text-muted">{p.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm text-muted">
                {p.tech.map((t) => (
                  <li key={t} className="rounded-md bg-raised px-2 py-0.5">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-7 text-[15px] font-semibold">
                {p.demo && (
                  <a href={p.demo} className="inline-flex items-center gap-1 text-cyan hover:underline">
                    Live demo <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
                <a href={p.repo} className="inline-flex items-center gap-1 hover:text-cyan">
                  Source code <ArrowUpRight size={16} aria-hidden />
                </a>
                <button onClick={() => setActive(p)} className="hover:text-cyan">
                  Project details
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-end bg-black/60 p-0 backdrop-blur-sm sm:place-items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="dlg-title"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-surface sm:rounded-3xl"
            >
              <img src={asset(active.thumb)} alt={active.thumbAlt} className="aspect-[16/9] w-full object-cover" />
              <div className="p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <h3 id="dlg-title" className="font-display text-2xl font-semibold">
                    {active.name}
                  </h3>
                  <button autoFocus onClick={() => setActive(null)} aria-label="Close details" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-raised">
                    <X size={20} />
                  </button>
                </div>
                <ul className="mt-5 space-y-3 text-muted">
                  {active.details.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {active.demo && (
                    <a href={active.demo} className="rounded-full bg-cyan px-5 py-2.5 font-semibold text-[#0a1024]">
                      Open live demo
                    </a>
                  )}
                  <a href={active.repo} className="rounded-full border border-line px-5 py-2.5 font-semibold hover:border-cyan">
                    View source code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}

function StatusPill({ status }: { status: string }) {
  const live = status === 'Live'
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-sm ${live ? 'bg-cyan/15 text-cyan' : 'bg-raised text-muted'}`}>
      <span aria-hidden className={`size-1.5 rounded-full ${live ? 'bg-cyan' : 'bg-muted'}`} />
      {status}
    </span>
  )
}

/* ------------------------------------------------------------------ studio */

function Studio() {
  return (
    <Section id="studio" tint>
      <SectionHead
        id="studio-h"
        title={site.studio}
        intro="A roadmap of small web products. One is live; the rest are labelled honestly as what they are today."
      />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {studio.map((c) => (
          <li key={c.key} className="overflow-hidden rounded-2xl border border-line bg-surface">
            <Cover kind={c.key} title={c.name} />
            <div className="p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-sm ${
                    c.stage === 'Live' ? 'bg-cyan/15 text-cyan' : c.stage === 'Next up' ? 'bg-violet/15 text-violet' : 'bg-raised text-muted'
                  }`}
                >
                  {c.stage}
                </span>
              </div>
              <p className="mt-2 text-[15px] text-muted">{c.line}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* ---------------------------------------------------------------- services */

function Services() {
  return (
    <Section id="services">
      <SectionHead
        id="services-h"
        title="Work with me"
        intro="Focused, well-scoped projects for startups, small businesses and creators. Every engagement starts with a short call to agree on scope."
      />
      <div className="grid gap-10 md:grid-cols-3">
        {services.map((s) => (
          <div key={s.group} className="border-t-2 border-cyan pt-6">
            <h3 className="font-display text-2xl font-bold">{s.group}</h3>
            <p className="mt-2 text-[15px] text-muted">{s.intro}</p>
            <ul className="mt-5 space-y-2.5">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ----------------------------------------------------------------- contact */

function Contact() {
  const channels = [
    contact.email && { href: `mailto:${contact.email}`, label: contact.email, icon: Mail, primary: true },
    contact.linkedin && { href: contact.linkedin, label: 'LinkedIn', icon: BriefcaseBusiness },
    contact.fiverr && { href: contact.fiverr, label: 'Fiverr', icon: ArrowUpRight },
    { href: contact.github, label: 'GitHub', icon: Code },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Mail; primary?: boolean }[]

  return (
    <section id="contact" aria-labelledby="contact-h" className="pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-[32px] border border-line bg-surface p-8 sm:p-14">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-violet/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 size-80 rounded-full bg-cyan/15 blur-3xl" />
          <div className="relative">
            <h2 id="contact-h" className="max-w-[18ch] font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.01em]">
              Have a project in mind?
            </h2>
            <p className="measure mt-5 text-lg text-muted">
              Tell me what you’re building and when you need it. I work with clients internationally and reply to every
              message.
            </p>
            <ul className="mt-9 flex flex-wrap gap-3">
              {channels.map(({ href, label, icon: Icon, primary }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold ${
                      primary ? 'bg-cyan text-[#0a1024] hover:brightness-110' : 'border border-line bg-bg/40 hover:border-cyan'
                    }`}
                  >
                    <Icon size={18} aria-hidden /> {label}
                  </a>
                </li>
              ))}
            </ul>
            <dl className="mt-10 grid gap-4 text-[15px] text-muted sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <dt className="sr-only">Location</dt>
                <MapPin size={16} aria-hidden />
                <dd>{contact.location}</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="sr-only">Availability</dt>
                <span aria-hidden className="size-2 rounded-full bg-cyan" />
                <dd>{contact.availability}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-[15px] text-muted">
        <p>
          © {new Date().getFullYear()} {site.name}, {site.studio}
        </p>
        <a href="https://github.com/Shawal-cell/shawal-portfolio" className="hover:text-ink">
          Source on GitHub
        </a>
      </div>
    </footer>
  )
}
