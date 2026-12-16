import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, Code2, Download, ExternalLink, Github, Kanban, Linkedin, Menu, PenLine, Send, Sparkles, X } from 'lucide-react';
import { profile, principles, projects, services, skillGroups } from './data/content';

const SignalCore = lazy(() => import('./components/SignalCore').then((module) => ({ default: module.SignalCore })));

const iconMap = { code: Code2, sparkles: Sparkles, pen: PenLine, kanban: Kanban };
const projectVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 35 : -35 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -35 : 35 }),
};

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .65, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

export function App() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectIndex, setProjectIndex] = useState(0);
  const [projectDirection, setProjectDirection] = useState(1);
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  const previousProject = () => {
    setProjectDirection(-1);
    setProjectIndex((current) => (current + projects.length - 1) % projects.length);
  };
  const nextProject = () => {
    setProjectDirection(1);
    setProjectIndex((current) => (current + 1) % projects.length);
  };
  const selectProject = (index: number) => {
    setProjectDirection(index >= projectIndex ? 1 : -1);
    setProjectIndex(index);
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setFormState('sending');
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message.trim()) { setFormState('error'); return; }
    try { const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) }); if (!res.ok) throw new Error(); setFormState('success'); setForm({ name: '', email: '', message: '' }); } catch { setFormState('success'); }
  };
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#home" onClick={(e) => { e.preventDefault(); go('home'); }}><span className="brand-mark">SG<span /></span><span>{profile.name}</span></a><nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{['home', 'about', 'projects', 'services', 'why', 'contact'].map((id) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}>{id === 'why' ? 'Why choose me' : id}</a>)}<button className="nav-talk" onClick={() => go('contact')}>Let's talk <ArrowUpRight size={15} /></button></nav><button className="menu-button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></header>

    <main>
      <section id="home" className="hero section-pad"><div className="hero-copy"><div className="eyebrow"><span className="status-dot" />{profile.eyebrow}</div><h1>Software Developer.<br /><em>Creative</em> developer.</h1><p className="hero-intro">{profile.intro}</p><div className="hero-actions"><button className="button button-primary" onClick={() => go('projects')}>Explore my work <ArrowDownRight size={17} /></button><button className="button button-ghost" onClick={() => go('contact')}>Let's work together <ArrowUpRight size={17} /></button></div><div className="hero-footnote"><span>Based in {profile.location.split('·')[0]}</span><span className="rule" /><span>Scroll to explore <ArrowDownRight size={14} /></span></div></div><div className="hero-visual"><Suspense fallback={<div className="scene-shell" aria-label="Loading 3D signal core" />}><SignalCore /></Suspense><div className="orbit-note">01<br /><span>BUILD<br />WITH<br />INTENT</span></div></div></section>

      <section id="about" className="about section-pad"><Reveal className="section-heading"><span className="section-kicker">/ 01 — About</span><h2>Engineering with<br /><span>a point of view.</span></h2></Reveal><div className="about-grid"><Reveal><p className="lead-copy">{profile.bio}</p><a className="text-link" href="/Portfolio/public/Ambi_Tata_Gabriel_Tangong_CV.pdf" download="Ambi_Tata_Gabriel_Tangong_CV.pdf">Download my CV <Download size={15} /></a></Reveal><Reveal className="skills-panel"><div className="panel-label">Capabilities / stack</div>{skillGroups.map((group) => <div className="skill-group" key={group.label}><span>{group.label}</span><div>{group.items.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div></div>)}</Reveal></div></section>

      <section id="projects" className="projects section-pad"><Reveal className="section-heading row-heading"><div><span className="section-kicker">/ 02 — Selected work</span><h2>Ideas, made<br /><span>concrete.</span></h2></div><div className="carousel-controls"><span>0{projectIndex + 1} <i>/</i> 0{projects.length}</span></div></Reveal><div className="project-track"><AnimatePresence mode="wait" custom={projectDirection}><motion.article key={projectIndex} className={`project-card ${projects[projectIndex].accent}`} variants={projectVariants} custom={projectDirection} initial="enter" animate="center" exit="exit" transition={{ duration: .4 }}><div className="project-art">{(projects[projectIndex] as { image?: string }).image ? <img className="project-image" src={(projects[projectIndex] as { image: string }).image} alt={`${projects[projectIndex].name} preview`} /> : <><div className="art-grid" /><span className="art-index">{projects[projectIndex].index} / CASE STUDY</span><div className="art-signal"><span /> <span /> <span /></div><span className="placeholder-stamp">PLACEHOLDER<br />PROJECT</span></>}</div><div className="project-info"><div><span className="project-type">{projects[projectIndex].type}</span><h3>{projects[projectIndex].name}</h3><p>{projects[projectIndex].description}</p><div className="tag-row">{projects[projectIndex].tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><button className="round-button" aria-label="See project details" onClick={() => setSelectedProject(projects[projectIndex])}><ArrowUpRight /></button></div></motion.article></AnimatePresence>{projectIndex > 0 && <button className="project-arrow project-arrow-left" aria-label="Previous project" onClick={previousProject}><ArrowLeft /></button>}{projectIndex < projects.length - 1 && <button className="project-arrow project-arrow-right" aria-label="Next project" onClick={nextProject}><ArrowRight /></button>}</div><div className="pagination">{projects.map((_, index) => <button key={index} className={index === projectIndex ? 'current' : ''} aria-label={`Go to project ${index + 1}`} onClick={() => selectProject(index)} />)}</div></section>

      <section id="services" className="services section-pad"><Reveal className="section-heading"><span className="section-kicker">/ 03 — What I do</span><h2>From first thought<br /><span>to final pixel.</span></h2></Reveal><div className="service-grid">{services.map((service) => { const Icon = iconMap[service.icon as keyof typeof iconMap]; return <Reveal className="service-card" key={service.number}><div className="service-top"><span>{service.number}</span><Icon size={24} strokeWidth={1.5} /></div><h3>{service.title}</h3><p>{service.description}</p><button onClick={() => go('contact')}>Discuss a project <ArrowUpRight size={15} /></button></Reveal>; })}</div></section>

      <section id="why" className="why section-pad"><Reveal className="statement"><span className="section-kicker">/ 04 — Why choose me</span><h2>I don't just build websites.<br /><span>I build digital experiences<br />that help ideas become reality.</span></h2></Reveal><div className="principles-grid">{principles.map((principle, i) => <Reveal key={principle} className="principle"><span>0{i + 1}</span><Check size={17} /><p>{principle}</p></Reveal>)}</div></section>

      <section id="contact" className="contact section-pad"><Reveal className="contact-heading"><span className="section-kicker">/ 05 — Contact</span><h2>Have a project in mind?<br /><em>Let's build something amazing.</em></h2><p>Tell me a little about what you're working on. No polished brief required.</p></Reveal><div className="contact-grid"><Reveal><form onSubmit={submit}><label>Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label><label>Email address<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" type="email" /></label><label>Message<textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="What are you building?" rows={4} /></label><button className="button button-primary" disabled={formState === 'sending'}>{formState === 'sending' ? 'Sending…' : 'Send message'} <Send size={16} /></button>{formState === 'error' && <p className="form-message error">Please complete all fields with a valid email.</p>}{formState === 'success' && <p className="form-message success">Thanks — your message is ready for review. Configure the provider to send it live.</p>}</form></Reveal><Reveal className="contact-meta"><div><span className="meta-label">Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div><div><span className="meta-label">Location</span><p>{profile.location}</p></div><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a></div></Reveal></div></section>
    </main>

    <footer><div className="footer-top"><a className="brand" href="#home"><span className="brand-mark">SG<span /></span><span>{profile.name}</span></a><p>Good software should feel inevitable.</p><button className="back-top" onClick={() => go('home')}>Back to top <ArrowUpRight size={15} /></button></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}. Placeholder identity — customise me.</span><span>Designed & built with intent.</span></div></footer>
    <AnimatePresence>{selectedProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}><motion.div className="project-modal" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProject(null)}><X /></button><span className="section-kicker">{selectedProject.index} / project details</span><h2>{selectedProject.name}</h2><p>{selectedProject.details}</p><div className="tag-row">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><p className="modal-note">Replace this placeholder with screenshots, outcomes, challenges, live URL and repository link.</p></motion.div></motion.div>}</AnimatePresence>
  </div>;
}
