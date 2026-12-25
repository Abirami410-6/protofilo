import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  Code2,
  Download,
  Github,
  GraduationCap,
  HeartPulse,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Network,
  Phone,
  PieChart,
  Radar,
  Send,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FormEvent, ReactNode, useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Project = {
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string[];
  tags: string[];
  Icon: LucideIcon;
  accent: string;
};

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
];

const skillGroups: Array<{ title: string; label: string; Icon: LucideIcon; items: string[]; accent: string }> = [
  {
    title: 'Programming languages',
    label: '01 / build',
    Icon: Terminal,
    items: ['Python', 'SQL'],
    accent: 'teal',
  },
  {
    title: 'Data analytics',
    label: '02 / discover',
    Icon: BarChart3,
    items: ['Data Analysis', 'Data Cleaning', 'Data Interpretation', 'Exploratory Data Analysis (EDA)'],
    accent: 'coral',
  },
  {
    title: 'AI & machine learning',
    label: '03 / model',
    Icon: BrainCircuit,
    items: ['Machine Learning', 'Predictive Modelling', 'Model Training', 'Model Evaluation'],
    accent: 'gold',
  },
  {
    title: 'Data visualization',
    label: '04 / explain',
    Icon: PieChart,
    items: ['Power BI', 'Microsoft Excel'],
    accent: 'blue',
  },
  {
    title: 'Tools & platforms',
    label: '05 / ship',
    Icon: ServerCog,
    items: ['Visual Studio Code', 'Jupyter Notebook', 'Google Colab', 'Git', 'GitHub'],
    accent: 'teal',
  },
];

const projects: Project[] = [
  {
    number: '01',
    title: 'Email Spam Detection',
    eyebrow: 'Machine learning / text processing',
    summary: 'A classification system that separates unwanted email from legitimate conversations.',
    description: [
      'Developed a machine learning-based system to identify and classify emails as spam or legitimate (ham).',
      'Used Python and text-processing techniques to analyze email content and extract relevant features.',
      'Implemented machine learning algorithms to improve spam classification accuracy.',
      'Built an automated solution to reduce unwanted emails and enhance email security.',
    ],
    tags: ['Python', 'Text processing', 'Machine Learning'],
    Icon: ShieldCheck,
    accent: 'teal',
  },
  {
    number: '02',
    title: 'Resume Screening System',
    eyebrow: 'Python / candidate intelligence',
    summary: 'An automated workflow for finding relevant skills and streamlining candidate shortlisting.',
    description: [
      'Developed a Python-based application to automate resume screening and candidate selection.',
      'Analyzed candidate resumes to identify relevant skills, qualifications, and experience.',
      'Implemented skill-matching and evaluation techniques to assess candidate suitability.',
      'Streamlined the recruitment process through automated candidate filtering and shortlisting.',
    ],
    tags: ['Python', 'Automation', 'Skill matching'],
    Icon: Radar,
    accent: 'coral',
  },
  {
    number: '03',
    title: 'Meditake Indicators',
    eyebrow: 'Healthcare / product design',
    summary: 'A health companion for monitoring essential indicators and staying on top of medication schedules.',
    description: [
      'Developed a healthcare application to monitor essential health indicators such as heart rate, blood pressure, and body temperature.',
      'Integrated medication reminders to help users maintain their daily medication schedules.',
      'Designed features for medicine ordering and health information management.',
      'Built a user-friendly interface to support convenient health monitoring and medication management.',
    ],
    tags: ['Health tech', 'Monitoring', 'User experience'],
    Icon: HeartPulse,
    accent: 'gold',
  },
];

const internships = [
  {
    role: 'AWS Intern',
    company: 'TECHSNAPIE SOLUTION',
    location: 'Coimbatore',
    description: 'Gained practical knowledge of Amazon Web Services (AWS) and cloud computing concepts. Explored cloud services and their applications in real-world environments.',
    Icon: Network,
  },
  {
    role: 'Java Programming Intern',
    company: 'CODTECH IT SOLUTION',
    location: 'Hyderabad',
    description: 'Developed foundational knowledge of Java programming and object-oriented concepts. Practiced coding, debugging, and implementing Java-based programs.',
    Icon: Code2,
  },
  {
    role: 'Python with Data Science Intern',
    company: 'Scorpleo Technologies',
    location: '',
    description: 'Gained hands-on experience in Python programming and data science concepts. Practiced data handling, analysis, and basic data-driven problem-solving.',
    Icon: BarChart3,
  },
  {
    role: 'Full Stack Development Intern',
    company: 'ScholarX',
    location: '',
    description: 'Developed web applications using Python, Flask, JavaScript, and SQLite. Gained practical experience in frontend development, backend integration, and database management.',
    Icon: BriefcaseBusiness,
  },
];

const certifications = [
  { title: 'Azure AI Fundamentals', issuer: 'Microsoft', type: 'Certification', Icon: BrainCircuit },
  { title: 'Smart India Hackathon 2025', issuer: 'Participant', type: 'Achievement', Icon: Award },
  { title: 'Hackathon', issuer: 'Coimbatore Institute of Technology', type: 'Achievement', Icon: Zap },
  { title: 'Python for Data Science', issuer: 'NPTEL (IIT Madras)', type: 'Certification', Icon: Terminal },
  { title: 'Software Project Management', issuer: 'NPTEL (IIT Kharagpur)', type: 'Certification', Icon: BriefcaseBusiness },
  { title: 'Privacy and Security in Online Social Media', issuer: 'NPTEL (IIIT Hyderabad)', type: 'Certification', Icon: ShieldCheck },
];

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-72px' }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.65, delay: shouldReduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionIntro({ index, kicker, title, text }: { index: string; kicker: string; title: string; text?: string }) {
  return (
    <div className="section-intro">
      <div className="section-index"><span>{index}</span><i /></div>
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      {text && <p className="section-lede">{text}</p>}
    </div>
  );
}

function App() {
  const shouldReduceMotion = useReducedMotion();
  const [isLoading, setIsLoading] = useState(true);
  const [isLight, setIsLight] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentRole, setCurrentRole] = useState('Python');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => setIsLoading(false), shouldReduceMotion ? 100 : 850);
    return () => window.clearTimeout(loadingTimer);
  }, [shouldReduceMotion]);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    setHasFinePointer(pointerQuery.matches);
    const handlePointer = (event: MouseEvent): void => setCursor({ x: event.clientX, y: event.clientY });
    if (pointerQuery.matches) window.addEventListener('mousemove', handlePointer);
    return () => window.removeEventListener('mousemove', handlePointer);
  }, []);

  useEffect(() => {
    const handleScroll = (): void => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: [0.05, 0.2, 0.5] },
    );
    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const roles = ['Python', 'SQL', 'Data Analytics', 'AI / ML'];
    let roleIndex = 0;
    const roleTimer = window.setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      setCurrentRole(roles[roleIndex]);
    }, 2200);
    return () => window.clearInterval(roleTimer);
  }, [shouldReduceMotion]);

  useEffect(() => {
    document.body.style.overflow = selectedProject || isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedProject, isMenuOpen]);

  const scrollToSection = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    setIsMenuOpen(false);
  };

  const updateField = (field: keyof ContactForm, value: string): void => {
    setForm((current) => ({ ...current, [field]: value }));
    if (formStatus !== 'idle') setFormStatus('idle');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setFormStatus('sending');
    setFormError('');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    if (error) {
      setFormStatus('error');
      setFormError('Your message could not be sent right now. Please email me directly instead.');
      return;
    }
    setForm({ name: '', email: '', subject: '', message: '' });
    setFormStatus('success');
  };

  return (
    <div className={`app-shell ${isLight ? 'light-theme' : ''}`}>
      <AnimatePresence>
        {isLoading && (
          <motion.div className="loading-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
            <div className="loader-mark"><span>AA</span><i /></div>
            <p>ABIRAMI A / DIGITAL PORTFOLIO</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      {hasFinePointer && <motion.div className="custom-cursor" animate={{ x: cursor.x, y: cursor.y }} transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}

      <header className={`site-header ${scrollProgress > 2 ? 'scrolled' : ''}`}>
        <button className="brand" onClick={() => scrollToSection('home')} aria-label="Go to home">
          <span className="brand-symbol">AA</span>
          <span className="brand-name">ABIRAMI <b>A</b></span>
        </button>
        <nav className={`desktop-nav ${isMenuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          {navigation.map((item) => (
            <button key={item.id} className={activeSection === item.id ? 'active' : ''} onClick={() => scrollToSection(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setIsLight((value) => !value)} aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}>
            {isLight ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button className="connect-button" onClick={() => scrollToSection('contact')}>Let's connect <ArrowUpRight size={15} /></button>
          <button className="menu-toggle" onClick={() => setIsMenuOpen((value) => !value)} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}>
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {navigation.map((item) => <button key={item.id} className={activeSection === item.id ? 'active' : ''} onClick={() => scrollToSection(item.id)}>{item.label}<ArrowUpRight size={16} /></button>)}
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section id="home" className="hero section-shell">
          <div className="hero-grid-lines" />
          <div className="hero-copy">
            <div className="status-line"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="status-line-rule" /></div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>ABIRAMI <em>A</em></h1>
            <div className="hero-role"><span>ASPIRING TECHNOLOGIST</span><i /> <AnimatePresence mode="wait"><motion.strong key={currentRole} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>{currentRole}</motion.strong></AnimatePresence></div>
            <p className="hero-description">I am an aspiring technologist with a strong foundation in Python, SQL, Data Analytics, and Artificial Intelligence &amp; Machine Learning. I am passionate about programming, problem-solving, and developing innovative technology-driven solutions.</p>
            <div className="hero-actions">
              <button className="button button-coral" onClick={() => scrollToSection('projects')}>Explore projects <ArrowUpRight size={17} /></button>
              <a className="button button-ghost" href="/ABIRAMI_A_RESUME%5Bupdated%5D.pdf" download>Download resume <Download size={16} /></a>
            </div>
            <div className="hero-socials">
              <span>FIND ME ON</span>
              <a href="https://www.linkedin.com/in/abirami-annamalai" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="https://github.com/Abirami410-6" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href="mailto:abiramiabi.0410@gmail.com" aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="visual-label label-top">PYTHON <span>//</span> AI/ML</div>
            <div className="portrait-wrap">
              <div className="portrait-glow" />
              <img src="/passphoto.jpeg" alt="Abirami A" className="portrait" />
              <div className="portrait-frame" />
            </div>
            <div className="visual-label label-bottom"><span>01</span> DATA-DRIVEN <b>THINKING</b></div>
            <div className="float-badge badge-python"><Terminal size={15} /><span>Python</span></div>
            <div className="float-badge badge-ai"><BrainCircuit size={15} /><span>AI / ML</span></div>
            <span className="shape shape-square" /><span className="shape shape-cross">+</span><span className="shape shape-ring" />
          </div>
          <div className="hero-footer"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><i /></div><span>COIMBATORE, IN</span></div>
        </section>

        <section id="about" className="section-shell about-section">
          <Reveal><SectionIntro index="01" kicker="Get to know me" title="Passionate about technology, data and innovation." text="I enjoy turning questions into structured thinking, and structured thinking into practical solutions." /></Reveal>
          <div className="about-grid">
            <Reveal className="about-statement" delay={0.08}><span className="quote-mark">“</span><p>Aspiring Technologist with a strong foundation in Python, SQL, Data Analytics, and Artificial Intelligence &amp; Machine Learning. Skilled in programming, data analysis, problem-solving, and extracting meaningful insights from data. Passionate about developing innovative, data-driven solutions and applying emerging technologies to solve real-world challenges. Eager to contribute technical skills, continuous learning, and analytical thinking to a growth-oriented IT organization.</p><div className="signature-line"><i /><span>ABIRAMI A / 2026</span></div></Reveal>
            <Reveal className="fact-grid" delay={0.16}>
              <div className="fact-card fact-feature"><span className="fact-label">01 / profile</span><MapPin size={19} /><strong>Tiruppur</strong><small>Tamil Nadu, India</small></div>
              <div className="fact-card"><span className="fact-label">02 / degree</span><GraduationCap size={19} /><strong>B.E. Computer Science</strong><small>SNS College of Technology</small></div>
              <div className="fact-card"><span className="fact-label">03 / duration</span><span className="fact-number">23—27</span><strong>Academic journey</strong><small>2023 — 2027</small></div>
              <div className="fact-card"><span className="fact-label">04 / cgpa</span><span className="fact-number">8.0<span>/10</span></span><strong>Consistent progress</strong><small>Current academic score</small></div>
            </Reveal>
          </div>
        </section>

        <section id="education" className="section-shell education-section">
          <Reveal><SectionIntro index="02" kicker="Educational journey" title="Building a thoughtful technical foundation." /></Reveal>
          <Reveal className="education-card" delay={0.1}>
            <div className="education-icon"><GraduationCap size={28} /></div>
            <div className="education-main"><span className="eyebrow">2023 — 2027 / undergraduate</span><h3>SNS College of Technology</h3><p>B.E., Computer Science and Engineering</p><span className="education-location"><MapPin size={14} /> Coimbatore, Tamil Nadu</span></div>
            <div className="education-score"><span>CGPA</span><strong>8.0</strong><small>/ 10</small></div>
            <div className="education-mark">CSE <ArrowUpRight size={18} /></div>
          </Reveal>
        </section>

        <section id="skills" className="section-shell skills-section">
          <Reveal><SectionIntro index="03" kicker="My technical expertise" title="Curiosity, structured into capability." text="A growing toolkit for building, analysing, and communicating technology-driven ideas." /></Reveal>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} className={`skill-card skill-${group.accent} ${index === 1 ? 'skill-tall' : ''}`} delay={0.06 * index}>
                <div className="card-topline"><span>{group.label}</span><group.Icon size={20} /></div><h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}><span><Check size={13} /></span>{item}</li>)}</ul>
                <div className="skill-card-index">0{index + 1}</div>
              </Reveal>
            ))}
            <Reveal className="skills-note" delay={0.3}><Sparkles size={20} /><p>Always learning.<br /><strong>Always iterating.</strong></p><span>OPEN TO GROWTH</span></Reveal>
          </div>
        </section>

        <section id="projects" className="section-shell projects-section">
          <Reveal><SectionIntro index="04" kicker="Featured projects" title="Ideas that move from problem to possibility." text="Selected work exploring machine learning, automation, and useful digital experiences." /></Reveal>
          <div className="projects-list">
            {projects.map((project, index) => (
              <Reveal key={project.title} className={`project-card project-${project.accent}`} delay={0.08 * index}>
                <div className="project-number">{project.number}</div><div className="project-visual"><project.Icon size={54} strokeWidth={1.2} /><span className="visual-orbit" /><span className="visual-dot" /></div>
                <div className="project-content"><p className="eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.summary}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                <button className="project-open" onClick={() => setSelectedProject(project)} aria-label={`View details for ${project.title}`}><span>View details</span><ArrowUpRight size={18} /></button>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="section-shell experience-section">
          <Reveal><SectionIntro index="05" kicker="Professional experience" title="Learning by doing, one chapter at a time." /></Reveal>
          <div className="timeline">
            {internships.map((internship, index) => (
              <Reveal key={internship.role} className="timeline-item" delay={0.08 * index}>
                <div className="timeline-rail"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
                <div className="timeline-card"><div className="timeline-icon"><internship.Icon size={20} /></div><div><p className="eyebrow">Internship / 0{index + 1}</p><h3>{internship.role}</h3><h4>{internship.company}{internship.location && <span> · {internship.location}</span>}</h4><p>{internship.description}</p></div><ArrowUpRight className="timeline-arrow" size={19} /></div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="certifications" className="section-shell certifications-section">
          <Reveal><SectionIntro index="06" kicker="Certifications & achievements" title="Milestones that keep the momentum moving." /></Reveal>
          <div className="certificate-grid">
            {certifications.map((certificate, index) => (
              <Reveal key={certificate.title} className="certificate-card" delay={0.05 * index}><div className="certificate-top"><span>0{index + 1}</span><certificate.Icon size={21} /></div><p>{certificate.type}</p><h3>{certificate.title}</h3><span className="certificate-issuer">{certificate.issuer}</span><div className="certificate-line" /></Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="section-shell contact-section">
          <div className="contact-heading"><Reveal><SectionIntro index="07" kicker="Let's connect" title="Let's connect and create something great." text="I am always interested in learning, connecting with professionals, and exploring opportunities in the technology industry." /></Reveal><div className="contact-orbit"><MessageCircle size={34} /><span /></div></div>
          <div className="contact-grid">
            <Reveal className="contact-details" delay={0.1}>
              <a className="contact-link" href="mailto:abiramiabi.0410@gmail.com"><span className="contact-icon"><Mail size={18} /></span><span><small>Email</small><strong>abiramiabi.0410@gmail.com</strong></span><ArrowUpRight size={17} /></a>
              <a className="contact-link" href="tel:+917358216267"><span className="contact-icon"><Phone size={18} /></span><span><small>Phone</small><strong>+91 73582 16267</strong></span><ArrowUpRight size={17} /></a>
              <div className="contact-link"><span className="contact-icon"><MapPin size={18} /></span><span><small>Based in</small><strong>Tiruppur, Tamil Nadu, India</strong></span></div>
              <div className="contact-social-row"><a href="https://www.linkedin.com/in/abirami-annamalai" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href="https://github.com/Abirami410-6" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></div>
            </Reveal>
            <Reveal className="contact-form-wrap" delay={0.18}><form onSubmit={handleSubmit}><div className="form-row"><label><span>Your name</span><input required minLength={2} value={form.name} onChange={(event) => updateField('name', event.target.value)} placeholder="Jane Smith" /></label><label><span>Your email</span><input required type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="jane@company.com" /></label></div><label><span>Subject</span><input required minLength={2} value={form.subject} onChange={(event) => updateField('subject', event.target.value)} placeholder="Let's build something meaningful" /></label><label><span>Message</span><textarea required minLength={10} rows={4} value={form.message} onChange={(event) => updateField('message', event.target.value)} placeholder="Tell me a little about your idea..." /></label><div className="form-submit-row"><button className="button button-coral" type="submit" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? 'Sending...' : 'Send message'} <Send size={16} /></button>{formStatus === 'success' && <span className="form-success"><Check size={15} /> Message sent successfully.</span>}{formStatus === 'error' && <span className="form-error">{formError}</span>}</div></form></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><span className="brand-symbol">AA</span><span>ABIRAMI A / DIGITAL PORTFOLIO</span></div><span>DESIGNED WITH INTENT <i /> 2026</span><button onClick={() => scrollToSection('home')} aria-label="Back to top"><ArrowUp size={17} /></button></footer>
      <a className="floating-contact" href="mailto:abiramiabi.0410@gmail.com" aria-label="Email Abirami"><Mail size={19} /><span>Say hello</span></a>
      {scrollProgress > 18 && <button className="back-to-top" onClick={() => scrollToSection('home')} aria-label="Back to top"><ArrowUp size={18} /></button>}

      <AnimatePresence>
        {selectedProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={20} /></button><div className={`modal-icon modal-${selectedProject.accent}`}><selectedProject.Icon size={38} /></div><p className="eyebrow">PROJECT {selectedProject.number} / {selectedProject.eyebrow}</p><h2 id="project-title">{selectedProject.title}</h2><div className="modal-content">{selectedProject.description.map((item) => <p key={item}><span><Check size={13} /></span>{item}</p>)}</div><div className="tag-row">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></motion.div></motion.div>}
      </AnimatePresence>
    </div>
  );
}

export default App;
