import { useState } from "react";
import Background3D from "./Background3D.jsx";
import { profile, stats, services, projects, toolkit, process, experience, education, certifications } from "./data.js";

const Photo = ({ className = "" }) => <img className={className} src={profile.photo} alt={`Portrait of ${profile.name}`} />;

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="topbar">
        <a className="brand" href="#top"><img src="/logo.svg" alt="" width="34" height="34" /><span>LOKESH G</span></a>
        <nav>
          <a href="#about">About</a><a href="#work">Projects</a><a href="#toolkit">Skills</a><a href="#experience">Internships</a><a href="#education">Education</a><a href="#contact">Contact</a>
        </nav>
        <span className="avail">AVAILABLE FOR OPPORTUNITIES ✦</span>
      </div>
      <div className="hero-grid">
        <div className="hero-type">
          <h1><span className="purple">{profile.first}</span><span className="white">{profile.title}</span></h1>
          <p className="script">{profile.name}</p>
          <p className="kicker">Python Developer Portfolio</p>
          <p className="tag">{profile.tagline}</p>
          <p className="code">{profile.code}</p>
          <div className="actions">
            <a className="btn solid" href={profile.resume} download>Download resume</a>
            <a className="btn" href="#work">View projects</a>
          </div>
        </div>
        <div className="hero-photo"><div className="sq"><Photo /></div></div>
      </div>
      <ul className="stats">
        {stats.map((s) => <li key={s.label}><b>{s.n}</b><span>{s.label}</span></li>)}
      </ul>
    </section>
  );
}

function Services() {
  const [before, after] = profile.about.split(profile.name);
  return (
    <section className="block" id="about">
      <div className="about-top">
        <div>
          <h2>ABOUT ME</h2>
          <p className="about-text">{before}<mark>{profile.name}</mark>{after}</p>
        </div>
      </div>
      <div className="cards4">
        {services.map((s, i) => (
          <article className="card" key={s.title}>
            <span className="ico">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <small>0{i + 1}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  const [tag, setTag] = useState("All");
  const list = projects.filter((p) => tag === "All" || p.tags.includes(tag));
  return (
    <section className="block" id="work">
      <div className="head"><h2>FEATURED PROJECTS</h2>
        <div className="filters">{tags.map((t) => <button key={t} className={t === tag ? "chip on" : "chip"} onClick={() => setTag(t)}>{t}</button>)}</div>
      </div>
      <div className="projects">
        {list.map((p, i) => (
          <article className="project" key={p.title}>
            <span className="num">0{i + 1}</span>
            <div className="cover"><img src={p.image} alt={`${p.title} illustration`} /></div>
            <div className="pbody"><div><h3>{p.title}</h3><p>{p.kind}</p></div></div>
            <ul className="detail"><li>{p.blurb}</li>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section className="block trio" id="toolkit">
      <div className="panel">
        <h2>MY TOOLKIT</h2>
        <ul className="tools">{toolkit.map((t) => <li key={t.name}><b>{t.short}</b><span>{t.name}</span></li>)}</ul>
      </div>
      <div className="panel">
        <h2>WORK PROCESS</h2>
        <ol className="steps">{process.map((s, i) => <li key={s.t}><b>0{i + 1}</b><div><h4>{s.t}</h4><p>{s.d}</p></div></li>)}</ol>
      </div>
      <div className="panel cta">
        <h2>LET'S BUILD SOMETHING AMAZING TOGETHER.</h2>
        <p>Open to full stack, embedded and IoT roles.</p>
        <a className="btn dark" href="#contact">Get in touch ↗</a>
      </div>
    </section>
  );
}

function Internships() {
  return (
    <section className="block" id="experience">
      <div className="head"><h2>INTERNSHIPS</h2></div>
      <div className="exp">
        {experience.map((e) => (
          <article className="card row" key={e.role}>
            <h3>{e.role}</h3><span className="muted">{e.org} · {e.when}</span>
            <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="block" id="education">
      <div className="head"><h2>EDUCATION</h2></div>
      <div className="exp">
        {education.map((e) => (
          <article className="card row" key={e.title}>
            <h3>{e.title}</h3><span className="muted">{e.place}</span>{e.when && <span className="muted">{e.when}</span>}
          </article>
        ))}
        <article className="card row">
          <h3>CERTIFICATIONS</h3>
          <ul className="ticks">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio message from " + f.name)}&body=${encodeURIComponent(f.message + "\n\nFrom: " + f.name + " (" + f.email + ")")}`;
    setSent(true);
  };
  return (
    <section className="block contact" id="contact">
      <div className="cinfo">
        <h2>CONTACT</h2>
        <ul>
          <li>✉ <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li>⌖ {profile.location}</li>
        </ul>
      </div>
      <div className="sq small"><Photo /></div>
      <div className="cform">
        <h2>LET'S CONNECT</h2>
        <form onSubmit={submit}>
          <input required placeholder="Your name" aria-label="Your name" value={f.name} onChange={set("name")} />
          <input required type="email" placeholder="Your email" aria-label="Your email" value={f.email} onChange={set("email")} />
          <textarea required rows="3" placeholder="Message" aria-label="Message" value={f.message} onChange={set("message")} />
          <button className="btn solid" type="submit">Send message</button>
          {sent && <p className="ok">Your email app should open with the message ready to send.</p>}
        </form>
        <div className="soc">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          <a href={`mailto:${profile.email}`} aria-label="Email">@</a>
        </div>
        <p className="code">{"</ CODE IS MY CRAFT, DESIGN IS MY VOICE />"}</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
    <Background3D />
    <main>
      <Hero /><Services /><Projects /><Toolkit /><Internships /><Education /><Contact />
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </main>
    </>
  );
}
