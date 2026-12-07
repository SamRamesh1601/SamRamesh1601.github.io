import { useEffect, useState } from "react";
import "./theme.css";
import Icon from "./icons";
import { stats, highlights, skills, projects, experience, process, services } from "./data";

const EMAIL = "josarun1601@gmail.com";
const GITHUB = "https://github.com/SamRamesh1601";
const LINKEDIN = "https://www.linkedin.com/in/ramesh-kumar-0136aa227/";
const BASE = import.meta.env.BASE_URL;
const RESUME = `${BASE}Ramesh-Kumar-Resume.pdf`;
const PHOTO = `${BASE}ramesh.png`;

const nav = [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"], ["Services", "services"], ["Contact", "contact"]];
const statIcons = ["layers", "users", "briefcase", "zap"];
const hlIcons = ["target", "award", "trend"];
const skillIcons = { "Frontend": "code", "Mobile": "phone", "Backend": "server", "Databases": "db", "Auth & Integrations": "shield", "DevOps & Engineering": "branch", "AI & Automation": "cpu" };
const projIcons = { "TH Driver & Admin Platform": "pin", "Clubado": "play", "College Tennis": "users", "Skylink": "briefcase", "Medvit": "heart", "HRM Power": "users", "TileImpact": "chart", "Face Authentication Attendance": "face" };
const stepIcons = ["search", "chip", "wrench", "rocket", "refresh"];
const svcIcons = ["globe", "phone", "layers", "server", "zap", "wrench"];
const facts = [["pin", "Based in", "Chennai, India"], ["clock", "Experience", "3+ years"], ["globe", "Focus", "Web and mobile apps"], ["zap", "Status", "Open to freelance work"]];
const strip = ["React", "React Native", "Node.js", "TypeScript", "Vue.js", "Laravel", "Python", "PostgreSQL", "MongoDB", "Docker", "GitHub Actions", "AWS EC2", "Firebase", "OpenAI API", "n8n"];

function useActive(ids) {
  const [a, setA] = useState("");
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); el && o.observe(el); });
    return () => o.disconnect();
  }, []);
  return a;
}

function CountUp({ value }) {
  const m = value.match(/^(\d+)(.*)$/);
  const [n, setN] = useState(0);
  useEffect(() => {
    const end = +m[1];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(end);
    let s;
    const f = (t) => { s ??= t; const p = Math.min((t - s) / 1200, 1); setN(Math.round(end * (1 - Math.pow(1 - p, 3)))); p < 1 && requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }, []);
  return <>{n}{m[2]}</>;
}

function Nav({ active }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="wrap">
        <a href="#top" className="logo disp"><span>RK</span>Ramesh Kumar</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><Icon n={open ? "x" : "menu"} /></button>
        <ul className={open ? "open" : ""}>
          {nav.map(([t, id]) => <li key={id}><a className={active === id ? "on" : ""} href={`#${id}`} onClick={() => setOpen(false)}>{t}</a></li>)}
          <li><a className="btn p sm" href={RESUME} download="Ramesh-Kumar-Resume.pdf"><Icon n="download" size={16} />Resume</a></li>
        </ul>
      </div>
    </header>
  );
}

function Photo({ cls }) {
  const [bad, setBad] = useState(false);
  return bad ? <div className={`ph ${cls}`}>RK</div> : <img className={`ph ${cls}`} src={PHOTO} alt="Ramesh Kumar" onError={() => setBad(true)} />;
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap grid">
        <div>
          <p className="label rise">FULL STACK ENGINEER · CHENNAI, INDIA</p>
          <h1 className="rise d1"><span>Building Digital Products.</span><span className="grad">Owning Every Detail.</span></h1>
          <p className="lead rise d2">I'm Ramesh Kumar, a Full Stack Developer with 3+ years of experience delivering scalable web and mobile applications. I take ownership of products from architecture and development to deployment and continuous improvement.</p>
          <div className="cta rise d2">
            <a className="btn p" href="#contact">Let's Discuss Your Project<Icon n="right" size={18} /></a>
            <a className="btn s" href="#projects">Explore My Work</a>
            <a className="btn s" href={RESUME} download="Ramesh-Kumar-Resume.pdf"><Icon n="download" size={18} />Download Resume</a>
          </div>
          <div className="soc rise d3">
            <span className="badge"><i className="dot" />Available for Freelance Projects</span>
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon n="github" /></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon n="linkedin" /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><Icon n="mail" /></a>
          </div>
        </div>
        <div className="rise d3">
          <div className="glass portrait">
            <Photo cls="big" />
            <div className="pinfo"><b className="disp">Ramesh Kumar</b><span>Full Stack Developer</span></div>
          </div>
          <div className="glass stats">
            {stats.map(([n, l], i) => <div className="stat" key={l}><Icon n={statIcons[i]} size={18} /><b><CountUp value={n} /></b><span>{l}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <div className="strip" aria-hidden="true">
      <div className="track">{[...strip, ...strip].map((s, i) => <span key={i}><i />{s}</span>)}</div>
    </div>
  );
}

function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <div className="about">
          <div>
            <p className="kicker">About</p>
            <h2 className="h2">More Than Just Writing Code.</h2>
            <div className="facts">
              {facts.map(([ic, k, v]) => <div key={k}><span className="ibox"><Icon n={ic} size={18} /></span><div><small>{k}</small><b>{v}</b></div></div>)}
            </div>
          </div>
          <div>
            <p>I'm a Full Stack Developer who enjoys taking complete ownership of software products. My experience spans web applications, mobile applications, backend architecture, real-time systems, business automation, and deployment workflows.</p>
            <p>I've worked across multiple technologies and managed complex projects while maintaining engineering quality, performance, and delivery standards.</p>
            <p>I believe great software is not just about writing code. It's about understanding problems, designing practical solutions, and delivering products that create real business value.</p>
            <a className="btn s" href={RESUME} download="Ramesh-Kumar-Resume.pdf"><Icon n="download" size={18} />Download Resume</a>
          </div>
        </div>
        <div className="g3">
          {highlights.map(([t, d], i) => <div className="card" key={t}><span className="ibox lg"><Icon n={hlIcons[i]} size={24} /></span><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="sec alt" id="skills">
      <div className="wrap">
        <p className="kicker">Technical expertise</p>
        <h2 className="h2">Tools I build with.</h2>
        <div className="g3">
          {skills.map(([t, list]) => (
            <div className="card skill" key={t}>
              <div className="shead"><span className="ibox"><Icon n={skillIcons[t]} size={20} /></span><h3>{t}</h3><small>{list.length}</small></div>
              <div className="badges">{list.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="sec" id="projects">
      <div className="wrap">
        <p className="kicker">Featured projects</p>
        <h2 className="h2">Products I've shipped.</h2>
        {projects.map((p, i) => (
          <article className="card proj" key={p.name}>
            <div className="prev">
              <span className="ibox lg"><Icon n={projIcons[p.name]} size={26} /></span>
              <span className="disp">{p.name}</span>
              <small className="pidx">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</small>
            </div>
            <div className="body">
              <p className="cat">{p.cat}</p>
              <h3>{p.name}</h3>
              <p style={{ color: "var(--tx2)", margin: 0 }}>{p.desc}</p>
              {p.points.length > 0 && <><h4>Key highlights</h4><ul>{p.points.map((x) => <li key={x}><Icon n="check" size={15} />{x}</li>)}</ul></>}
              {p.tech.length > 0 && <div className="badges">{p.tech.map((t) => <span className="tag" key={t}>{t}</span>)}</div>}
              {p.links.length > 0 && <div className="links">{p.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noreferrer"><Icon n={l === "Play Store" ? "play" : "globe"} size={15} />{l}<Icon n="up" size={14} /></a>)}</div>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="sec alt" id="experience">
      <div className="wrap">
        <p className="kicker">Professional experience</p>
        <h2 className="h2">Where I've worked.</h2>
        <div className="tl">
          {experience.map((j) => (
            <div className="job" key={j.role + j.when}>
              <span className="jico"><Icon n="briefcase" size={16} /></span>
              <span className="when">{j.when}</span>
              <h3>{j.role}</h3>
              <p className="org">{j.org} · <Icon n="pin" size={14} /> {j.where}</p>
              <ul>{j.points.map((x) => <li key={x}><Icon n="check" size={14} />{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="sec" id="process">
      <div className="wrap">
        <p className="kicker">Engineering approach</p>
        <h2 className="h2">From Idea to Production.</h2>
        <div className="steps">
          {process.map(([t, d], i) => (
            <div className="step" key={t}><i><Icon n={stepIcons[i]} size={20} /></i><div><small>Step {i + 1}</small><h3>{t}</h3><p>{d}</p></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="sec alt" id="services">
      <div className="wrap">
        <p className="kicker">Services</p>
        <h2 className="h2">How I Can Help Your Business.</h2>
        <div className="g3">
          {services.map(([t, d], i) => (
            <div className="card svc" key={t}><span className="ibox lg"><Icon n={svcIcons[i]} size={24} /></span><h3>{t}</h3><p>{d}</p><a href="#contact">Discuss this service<Icon n="right" size={16} /></a></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nProject type: ${f.get("type")}\nBudget: ${f.get("budget")}\n\n${f.get("msg")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project inquiry from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
  };
  const rows = [["mail", "Email", EMAIL, `mailto:${EMAIL}`], ["github", "GitHub", "SamRamesh1601", GITHUB], ["linkedin", "LinkedIn", "ramesh-kumar", LINKEDIN], ["pin", "Location", "Chennai, India", null]];
  return (
    <section className="sec contact" id="contact">
      <div className="wrap cgrid">
        <div>
          <p className="kicker">Contact</p>
          <h2 className="h2">Have a Product Idea? Let's Build It.</h2>
          <p className="lead" style={{ marginTop: 20 }}>Whether you're a startup founder, business owner, or software agency looking for an experienced development partner, I'd love to hear about your project.</p>
          <div className="info">
            {rows.map(([ic, k, v, u]) => {
              const c = <><span className="ibox"><Icon n={ic} size={18} /></span><div><small>{k}</small><b>{v}</b></div></>;
              return u ? <a key={k} href={u} target={u.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{c}</a> : <div key={k}>{c}</div>;
            })}
          </div>
          <a className="btn s" style={{ marginTop: 26 }} href={RESUME} download="Ramesh-Kumar-Resume.pdf"><Icon n="download" size={18} />Download Resume</a>
        </div>
        <form className="glass" onSubmit={send}>
          <div className="row">
            <label>Name<input name="name" required autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          </div>
          <div className="row">
            <label>Project type<select name="type"><option>Web application</option><option>Mobile app</option><option>SaaS product</option><option>Backend / API</option><option>Automation</option><option>Maintenance & support</option></select></label>
            <label>Budget range<select name="budget"><option>Under ₹1,000</option><option>₹1,000 – ₹5,000</option><option>₹5,000 – ₹15,000</option><option>₹15,000+</option><option>Not sure yet</option></select></label>
          </div>
          <label>Project description<textarea name="msg" rows="5" required /></label>
          <button className="btn p" type="submit"><Icon n="send" size={18} />Send Inquiry</button>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  const active = useActive(nav.map((n) => n[1]));
  const [top, setTop] = useState(false);
  useEffect(() => {
    const f = () => setTop(window.scrollY > 700);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <Nav active={active} />
      <main><Hero /><Strip /><About /><Skills /><Projects /><Experience /><Process /><Services /><Contact /></main>
      <footer>
        <div className="wrap">
          <span>Designed and developed by Ramesh Kumar.</span>
          <nav>
            <a href={GITHUB} target="_blank" rel="noreferrer"><Icon n="github" size={16} />GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer"><Icon n="linkedin" size={16} />LinkedIn</a>
            <a href={`mailto:${EMAIL}`}><Icon n="mail" size={16} />Email</a>
          </nav>
        </div>
      </footer>
      <a href="#top" className={`totop ${top ? "show" : ""}`} aria-label="Back to top"><Icon n="up2" /></a>
    </>
  );
}
