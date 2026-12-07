import { useEffect, useState } from 'react'
import { contact, skills, projects, services, experience } from './config.js'

const wa = `https://wa.me/${contact.whatsapp}`
const mail = `mailto:${contact.email}`
const resumeUrl = `${import.meta.env.BASE_URL}${contact.resume}`

const Icon = {
  github: <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />,
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" />,
  whatsapp: <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.2-.7-2.7-1.1-4.4-3.8-4.6-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z" />,
}

function Social({ type, href, label }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label}
       className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-blue hover:text-white">
      <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">{Icon[type]}</svg>
    </a>
  )
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal mb-12 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        {intro && <p className="mt-4 text-muted">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

const Btn = ({ href, children, primary, download }) => (
  <a href={href} download={download}
     className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${primary ? 'grad-bg text-white' : 'border border-line text-text hover:border-blue'}`}>
    {children}
  </a>
)

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Services', '#services'], ['Experience', '#experience']]
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-bold">Ramesh<span className="grad-text">.dev</span></a>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          {links.map(([l, h]) => <a key={h} href={h} className="transition hover:text-white">{l}</a>)}
          <a href={resumeUrl} download className="transition hover:text-white">Resume</a>
          <a href="#contact" className="grad-bg rounded-full px-4 py-2 font-semibold text-white">Contact</a>
        </nav>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" className="size-6 stroke-current" fill="none" strokeWidth="2"><path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-line px-5 py-3 md:hidden">
          {[...links, ['Resume', resumeUrl], ['Contact', '#contact']].map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="py-2 text-muted hover:text-white">{l}</a>
          ))}
        </nav>
      )}
    </header>
  )
}

function HeroVisual() {
  const rows = [['Web', 'React · Vue · Node'], ['Mobile', 'React Native'], ['Backend', 'Fastify · Django · REST']]
  return (
    <div className="glass relative mx-auto w-full max-w-md rounded-2xl p-5">
      <div className="mb-4 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-white/15" />)}</div>
      <div className="space-y-3">
        {rows.map(([a, b], i) => (
          <div key={a} className="flex items-center justify-between rounded-xl border border-line bg-ink/60 px-4 py-3" style={{ marginLeft: i * 16 }}>
            <span className="font-semibold">{a}</span><span className="text-sm text-muted">{b}</span>
          </div>
        ))}
        <div className="rounded-xl border border-line bg-ink/60 px-4 py-3">
          <div className="mb-2 flex justify-between text-sm"><span className="font-semibold">Shipping to production</span><span className="text-muted">API · UI · Data</span></div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="grad-bg h-full w-4/5 rounded-full" /></div>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="orb pointer-events-none absolute -left-24 top-24 size-96 rounded-full bg-blue/20 blur-[110px]" />
      <div className="orb pointer-events-none absolute -right-24 top-64 size-96 rounded-full bg-violet/20 blur-[110px]" style={{ animationDelay: '-6s' }} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-32">
        <div>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-muted">
            <span className="size-2 rounded-full bg-emerald-400" /> Available for freelance projects
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Building digital products that make an <span className="grad-text">impact.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted">
            I'm Ramesh, a Full Stack Developer who transforms ideas into scalable web applications, mobile experiences, and powerful backend systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn href="#contact" primary>Let's work together</Btn>
            <Btn href="#projects">Explore my work</Btn>
            <Btn href={resumeUrl} download>Download resume</Btn>
          </div>
          <div className="mt-8 flex gap-3">
            <Social type="github" href={contact.github} label="GitHub" />
            <Social type="linkedin" href={contact.linkedin} label="LinkedIn" />
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}

function About() {
  const items = [
    ['Full Stack Development', 'Interfaces, APIs and databases built to work together.'],
    ['Real-World Project Experience', 'Business apps, management systems and mobile products in daily use.'],
    ['End-to-End Product Development', 'From requirements to deployment, handled by one engineer.'],
  ]
  return (
    <Section id="about" title="Engineering ideas into reality">
      <p className="reveal max-w-3xl text-lg text-muted">
        I'm a passionate Full Stack Developer with hands-on experience building real-world business applications, management systems, mobile applications, and backend solutions. I enjoy solving complex problems and turning business requirements into reliable software.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {items.map(([t, d]) => (
          <div key={t} className="reveal glass rounded-2xl p-6">
            <h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" title="Technical expertise" intro="The tools I use to design, build and ship complete products.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.title} className="reveal glass rounded-2xl p-6">
            <h3 className="font-semibold">{s.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.items.map((i) => <span key={i} className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-sm text-muted">{i}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Mock({ type }) {
  const bar = 'rounded bg-white/10'
  return (
    <div className="relative h-48 overflow-hidden rounded-xl border border-line bg-gradient-to-br from-blue/15 via-ink to-violet/20 p-4">
      {type === 'dashboard' && (
        <div className="grid h-full grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => <div key={i} className={`${bar} h-10`} />)}
          <div className={`${bar} col-span-2 row-span-2`} /><div className={`${bar} row-span-2`} />
        </div>
      )}
      {type === 'table' && (
        <div className="space-y-2">
          <div className="grad-bg h-6 w-1/3 rounded opacity-80" />
          {[0, 1, 2, 3, 4].map((i) => <div key={i} className={`${bar} h-6`} style={{ opacity: 1 - i * 0.14 }} />)}
        </div>
      )}
      {type === 'face' && (
        <div className="grid h-full place-items-center">
          <div className="relative size-28 rounded-2xl border-2 border-dashed border-blue/60">
            <div className="absolute left-1/2 top-5 size-12 -translate-x-1/2 rounded-full bg-white/15" />
            <div className="absolute bottom-3 left-1/2 h-8 w-16 -translate-x-1/2 rounded-t-full bg-white/10" />
          </div>
        </div>
      )}
    </div>
  )
}

function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro="A selection of business systems I've designed and built.">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="reveal glass flex flex-col rounded-2xl p-5">
            <Mock type={p.mock} />
            <span className="mt-5 w-fit rounded-full bg-blue/15 px-3 py-1 text-xs font-medium text-blue">{p.tag}</span>
            <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted">{p.desc}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tech.map((t) => <span key={t} className="rounded-md border border-line px-2 py-1 text-xs text-muted">{t}</span>)}
            </div>
            <div className="mt-5 flex gap-3">
              <a href={`${mail}?subject=${encodeURIComponent('Details about ' + p.title)}`} className="grad-bg rounded-full px-4 py-2 text-sm font-semibold text-white">View details</a>
              {p.source && <a href={p.source} target="_blank" rel="noreferrer" className="rounded-full border border-line px-4 py-2 text-sm hover:border-blue">Source code</a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Services() {
  return (
    <Section id="services" title="Services" intro="Ways I can help you build, fix or grow your product.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="reveal glass flex flex-col rounded-2xl p-6">
            <h3 className="font-semibold">{s.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted">{s.desc}</p>
            <a href={`#contact`} className="mt-5 text-sm font-semibold text-blue hover:text-white">Enquire about this</a>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" title="Work experience">
      <ol className="relative ml-3 border-l border-line">
        {experience.map((e, i) => (
          <li key={i} className="reveal relative pb-12 pl-8 last:pb-0">
            <span className="grad-bg absolute -left-[7px] top-1.5 size-3.5 rounded-full" />
            <h3 className="text-lg font-semibold">{e.role}</h3>
            <p className="text-sm text-muted">{e.company}{e.place && `, ${e.place}`}{e.dates && ` · ${e.dates}`}</p>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-sm text-muted marker:text-violet">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', type: 'Website', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    const body = `Name: ${f.name}\nEmail: ${f.email}\nProject type: ${f.type}\n\n${f.message}`
    window.location.href = `${mail}?subject=${encodeURIComponent('Project enquiry: ' + f.type)}&body=${encodeURIComponent(body)}`
  }
  const field = 'w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm placeholder:text-muted/60 focus:border-blue focus:outline-none'
  return (
    <Section id="contact" title="Have an idea? Let's build something great." intro="Looking for a reliable developer to bring your next project to life? Let's discuss your requirements.">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <form onSubmit={send} className="reveal glass space-y-4 rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm">Name<input required className={`${field} mt-1.5`} value={f.name} onChange={set('name')} autoComplete="name" /></label>
            <label className="text-sm">Email<input required type="email" className={`${field} mt-1.5`} value={f.email} onChange={set('email')} autoComplete="email" /></label>
          </div>
          <label className="block text-sm">Project type
            <select className={`${field} mt-1.5`} value={f.type} onChange={set('type')}>
              {['Website', 'Web application', 'Mobile app', 'Backend / API', 'Bug fixing', 'Maintenance', 'Other'].map((t) => <option key={t} className="bg-ink">{t}</option>)}
            </select>
          </label>
          <label className="block text-sm">Message<textarea required rows={5} className={`${field} mt-1.5`} value={f.message} onChange={set('message')} /></label>
          <button className="grad-bg rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">Send message</button>
        </form>
        <div className="reveal space-y-3">
          {[['Email', contact.email, mail], ['WhatsApp', `+${contact.whatsapp}`, wa], ['GitHub', 'SamRamesh1601', contact.github], ['LinkedIn', 'Ramesh Kumar', contact.linkedin]].map(([l, v, h]) => (
            <a key={l} href={h} target="_blank" rel="noreferrer" className="glass flex items-center justify-between rounded-xl px-5 py-4 transition hover:border-blue">
              <span className="text-sm text-muted">{l}</span><span className="text-sm font-medium">{v}</span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>Designed & built by Ramesh Kumar. © {new Date().getFullYear()}</p>
        <div className="flex gap-3">
          <Social type="github" href={contact.github} label="GitHub" />
          <Social type="linkedin" href={contact.linkedin} label="LinkedIn" />
          <Social type="whatsapp" href={wa} label="WhatsApp" />
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero /><About /><Skills /><Projects /><Services /><Experience /><Contact />
      </main>
      <Footer />
    </>
  )
}
