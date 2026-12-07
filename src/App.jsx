import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Braces, Check, Mail, Menu, X, ExternalLink, MapPin, Send } from 'lucide-react'
import { projects } from './data/projects.js'
import profileImage from '../photo_2026-12-07_18-05-25.jpg'

const profile = {
  name: 'Oguntade Charles',
  role: 'Web Developer',
  location: 'Nigeria',
  email: 'oguntadecharles116@gmail.com',
  image: profileImage,
  whatsapp: '07080381642',
  linkedin: '',
  github: 'https://github.com/luwacharles',
}

const skillGroups = [
  { title: 'Frontend Development', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'Backend Development', items: ['Add backend technologies'] },
  { title: 'Databases', items: ['Add database technologies'] },
  { title: 'Programming Languages', items: ['JavaScript', 'Add languages'] },
  { title: 'Development Tools', items: ['Git', 'GitHub', 'VS Code'] },
  { title: 'Design Tools', items: ['Canva', 'CorelDRAW'] },
]

const services = [
  ['01', 'Website Development', 'Building complete, maintainable web experiences from concept to deployment.'],
  ['02', 'Responsive Web Design', 'Creating fluid layouts that feel intentional on every screen size.'],
  ['03', 'Frontend Development', 'Turning interface ideas into fast, accessible and interactive applications.'],
  ['04', 'Website Maintenance', 'Improving, updating and supporting existing websites as needs evolve.'],
  ['05', 'Database Integration', 'Connecting applications to structured data with practical, reliable solutions.'],
]

const timeline = [
  { year: '2026', title: 'Computer Science Graduate', place: 'Ajayi Crowther University, Oyo', text: 'Graduated in 2026 with a foundation in computing, software development and problem solving.' },
  { year: 'Present', title: 'Web Development Practice', place: 'Personal projects & continuous learning', text: 'Building modern web experiences and strengthening frontend, backend and database skills.' },
  { year: 'Experience', title: 'Data Annotation', place: 'Professional experience — details can be added', text: 'Experience supporting structured data tasks and careful digital work.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All Projects')
  const [cursor, setCursor] = useState({ x: -100, y: -100 })

  useEffect(() => {
    const handleMove = (event) => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', handleMove)

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible'))
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

    return () => {
      window.removeEventListener('pointermove', handleMove)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const revealProjects = window.requestAnimationFrame(() => {
      document.querySelectorAll('.projects-grid .project-card').forEach((card) => {
        card.classList.add('visible')
      })
    })

    return () => window.cancelAnimationFrame(revealProjects)
  }, [activeFilter])

  const filters = ['All Projects', 'Web Development', 'Frontend', 'Full Stack', 'Other Projects']
  const visibleProjects = activeFilter === 'All Projects'
    ? projects
    : projects.filter((project) => {
        const projectCategories = project.categories || (project.category ? [project.category] : [])
        return projectCategories.includes(activeFilter)
      })

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const data = new FormData(form)
    const subject = encodeURIComponent(data.get('subject') || 'Portfolio enquiry')
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <div className="cursor-glow" style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }} />
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Primary navigation">
          <button className="brand" onClick={() => scrollTo('#home')} aria-label="Go to top">
            <span>OC</span><i />
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {['About', 'Skills', 'Work', 'Services', 'Contact'].map((item) => (
              <button key={item} onClick={() => scrollTo(`#${item.toLowerCase()}`)}>{item}</button>
            ))}
          </div>
          <button className="nav-cta" onClick={() => scrollTo('#contact')}>Let's talk <ArrowUpRight size={15} /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid container">
            <div className="hero-copy reveal">
              <div className="eyebrow"><span /> WEB DEVELOPER | COMPUTER SCIENCE GRADUATE</div>
              <h1>{profile.name}</h1>
              <p className="hero-kicker">Building Digital <em>Experiences</em> Through Code.</p>
              <p className="hero-intro">I develop modern, responsive and user-friendly web applications with a focus on clean code, thoughtful interaction and purposeful design.</p>
              <div className="hero-actions">
                <button className="button primary" onClick={() => scrollTo('#work')}>Explore My Work <ArrowDown size={17} /></button>
                <button className="button secondary" onClick={() => scrollTo('#contact')}>Get In Touch <ArrowUpRight size={17} /></button>
              </div>
            </div>
            <div className="portrait-wrap reveal">
              <div className="portrait-label vertical">CHARLES / PORTRAIT</div>
              <div className="portrait-card">
                <div className="portrait-placeholder">
                  <img src={profile.image} alt="Oguntade Charles" />
                </div>
              </div>
              <div className="frame-dot dot-a" /><div className="frame-dot dot-b" /><div className="frame-dot dot-c" /><div className="frame-dot dot-d" />
              <div className="degree-tag"><span>CS</span><div><strong>2026</strong><small>Graduate</small></div></div>
            </div>
          </div>
          <button className="scroll-cue" onClick={() => scrollTo('#about')}><span>Scroll to explore</span><i /></button>
        </section>

        <section className="section about" id="about">
          <div className="container">
            <div className="section-heading reveal"><span>01</span><h2>About me</h2><p>Who I am and how I think</p></div>
            <div className="about-grid">
              <div className="about-copy reveal">
                <p className="about-lead">I’m a <strong>Computer Science graduate</strong> and web developer with a passion for turning ideas into clear, useful digital experiences.</p>
                <p>My interest in web development sits at the intersection of engineering and design. I enjoy understanding a problem, shaping a practical solution and refining every detail until it feels intuitive.</p>
                <p>I am especially motivated by creating responsive, accessible websites that are functional, visually appealing and easy to use.</p>
                <div className="facts">
                  <div><small>Qualification</small><strong>Computer Science</strong></div>
                  <div><small>Graduation</small><strong>2026</strong></div>
                  <div><small>Focus</small><strong>Web Development</strong></div>
                </div>
              </div>
              <aside className="about-aside reveal">
                <div className="status-line"><span /> Available for opportunities</div>
                <p><MapPin size={16} /> {profile.location}</p>
                <blockquote>“Good technology should make complex things feel simple.”</blockquote>
              </aside>
            </div>
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="container">
            <div className="section-heading reveal"><span>02</span><h2>Skills & tools</h2><p>My technical toolkit</p></div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card reveal" key={group.title}>
                  <div className="skill-index">0{index + 1}</div>
                  <h3>{group.title}</h3>
                  <ul>{group.items.map((item) => <li key={item}><Check size={13} /> {item}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section work" id="work">
          <div className="container">
            <div className="section-heading reveal"><span>03</span><h2>Selected work</h2><p>Projects built with purpose</p></div>
            <div className="filters reveal" role="group" aria-label="Project filters">
              {filters.map((filter) => (
                <button key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>{filter}</button>
              ))}
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project, index) => (
                <article className="project-card reveal" key={project.id}>
                  <div className="project-media">
                    {project.image ? <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" /> : <div className="project-placeholder"><span>0{index + 1}</span><Braces size={58} strokeWidth={1} /></div>}
                    <div className="project-category">{(project.categories || [project.category]).join(' · ')}</div>
                  </div>
                  <div className="project-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tech-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                    <ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    <div className="project-links">
                      {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">Live website <ExternalLink size={15} /></a> : <span className="disabled-link">Live demo placeholder</span>}
                      {project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noreferrer"><Braces size={15} /> Repository</a> : <span className="disabled-link">GitHub placeholder</span>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="container">
            <div className="section-heading reveal"><span>04</span><h2>Services</h2><p>How I can help</p></div>
            <div className="services-list">
              {services.map(([number, title, text]) => (
                <article className="service-row reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight /></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="container">
            <div className="section-heading reveal"><span>05</span><h2>Experience & education</h2><p>My journey so far</p></div>
            <div className="timeline">
              {timeline.map((item) => (
                <article className="timeline-item reveal" key={item.title}><time>{item.year}</time><div><h3>{item.title}</h3><strong>{item.place}</strong><p>{item.text}</p></div></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-copy reveal">
                <div className="eyebrow"><span /> START A CONVERSATION</div>
                <h2>Let’s build<br /><em>something great.</em></h2>
                <p>Have an opportunity, project or just want to connect? Send me a message.</p>
                <div className="contact-links">
                  <a href={`mailto:${profile.email}`}><Mail size={18} /><span><small>Email</small>{profile.email}</span></a>
                  {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={18} /><span><small>LinkedIn</small>View profile</span></a>}
                  {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Braces size={18} /><span><small>GitHub</small>View repositories</span></a>}
                </div>
              </div>
              <form className="contact-form reveal" onSubmit={handleSubmit}>
                <label>Name<input name="name" required minLength="2" placeholder="Your name" /></label>
                <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
                <label>Subject<input name="subject" required placeholder="How can I help?" /></label>
                <label>Message<textarea name="message" required minLength="10" placeholder="Tell me about your project..." /></label>
                <button className="button primary" type="submit">Send message <Send size={16} /></button>
                <small className="form-note">Submitting opens your email app. No data is stored by this website.</small>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner"><div className="brand"><span>OC</span><i /></div><p>© 2026 {profile.name}. All rights reserved.</p><button onClick={() => scrollTo('#home')}>Back to top <ArrowUpRight size={14} /></button></div>
      </footer>
    </>
  )
}

export default App
