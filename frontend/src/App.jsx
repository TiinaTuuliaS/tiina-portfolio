import { useEffect, useRef, useState } from 'react'
import { ArrowIcon } from './icons'
import { LanguageSwitch, useLanguage } from './language'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const skillGroups = [
  { title: 'Full-stack web development', skills: ['React', 'TypeScript', 'JavaScript', 'C#', 'React Router', 'Framer Motion', 'Node.js', 'Express', 'Python', 'FastAPI'] },
  { title: 'Databases & backend', skills: ['Azure', 'MongoDB', 'Mongoose', 'SQLite', 'SQLAlchemy', 'REST APIs', 'Authentication'] },
  { title: 'AI development', skills: ['OpenAI API', 'GPT-4.1', 'LLM applications', 'CrewAI', 'AI agents', 'Serper', 'Pydantic'] },
  { title: 'Tools & integrations', skills: ['Git', 'GitHub', 'Docker', 'Railway', 'Stripe', 'Resend', 'Cloudinary', 'Redis'] },
  { title: 'Testing & quality', skills: ['unittest', 'Jest', 'React Testing Library', 'Structured validation'] },
  { title: 'Currently exploring', skills: ['NestJS', 'PostgreSQL', 'PostGIS'], exploring: true },
]

const workInProgress = [
  { title: 'ha.ku', eyebrow: { fi: 'MUSIIKKISTUDIO / KEHITTEILLÄ', en: 'MUSIC STUDIO / IN DEVELOPMENT' }, image: '/wip-haku.png', description: { fi: 'Selainpohjainen musiikkistudio, jossa käyttäjä säveltää omia biittejä, rakentaa ideoita ja tallentaa soundeja paikallisesti. Tulossa on myös AI-avustaja sopivien äänimaailmojen valintaan.', en: 'A browser-based music studio for composing beats, developing ideas and saving sounds locally. An AI assistant for choosing fitting sound worlds is also in development.' }, stack: ['React', 'TypeScript', 'Web Audio API', 'IndexedDB'], github: 'https://github.com/TiinaTuuliaS/ha.kumusic', href: '/projects/haku-music' },
  { title: 'Konkari', eyebrow: { fi: 'RETKEILYSOVELLUS / KEHITTEILLÄ', en: 'HIKING APP / IN DEVELOPMENT' }, image: '/wip-konkari.png', description: { fi: 'Retkeilysovellus, joka kokoaa kartan, kohdetiedot ja retkeilijöiden havainnot samaan käytännölliseen näkymään.', en: 'A hiking app that brings maps, destination details and hikers’ observations into one practical view.' }, stack: ['React', 'Leaflet', 'NestJS', 'PostgreSQL'], github: 'https://github.com/TiinaTuuliaS/Retkeilyapp', href: '/projects/konkari' },
]

const copy = {
  fi: {
    nav: ['Minusta', 'Osaaminen', 'Projektit', 'Visual work', 'CV', 'Ota yhteyttä'],
    eyebrow: 'OPEN TO WORK · AI & FULL-STACK',
    title: <>Hei, olen <em>Tiina.</em><br />Rakennan asioita,<br />jotka tuntuvat tulevaisuudelta.</>,
    intro: 'Visual merchandiserista full-stack-kehittäjäksi. Rakennan nyt LLM-sovelluksia ja etsin seuraavaa mahdollisuuttani teknologiassa.',
    chatTitle: 'Kysy minulta mitä vain',
    chatSubtitle: 'CV-chatbot · vastaa Tiinana',
    placeholder: 'Kirjoita kysymys...',
    send: 'Lähetä',
    quick: ['Miten toteutit tämän CV-chatbotin?', 'Mitä teknologioita käytät käytännössä?', 'Miten VM-taustasi näkyy kehittäjätyössä?', 'Millaisessa roolissa haluaisit työskennellä?'],
    skills: 'Tech universe', projects: 'Valittuja projekteja', projectLabel: 'FULL-STACK E-COMMERCE', projectTitle: 'Dreamland v2', projectIntro: 'Korubrändille rakennettu täyden palvelun verkkokauppa — tuotteen löytämisestä maksun vahvistukseen.', projectBody: 'Rakensin kirjautumisen, kategoriat, ostoskorin, alennuskoodit, Stripe-maksuvirran, tilausviestit sekä roolipohjaisen hallintanäkymän tuotteiden ja myynnin hallintaan.', liveDemo: 'Avaa live-demo', viewCode: 'Katso koodi', caseStudy: 'Tutustu projektiin', portfolioCaseLabel: 'CASE STUDY / FULL-STACK AI-KOKEMUS', portfolioTitle: 'Portfolio & AI CV Chat', portfolioDescription: 'Oma portfoliosovellukseni, jossa rekrytoija voi tutustua työhöni, ladata CV:n ja keskustella kokemuksestani AI-chatin kautta.', caseAndDemo: 'Tutustu projektiin ja kokeile chattia', researchCaseLabel: 'CASE STUDY / LÄHTEISIIN PERUSTUVA TUTKIMUS', researchTitle: 'Tutkimusassistentti', researchAlt: 'Tutkimusassistentin aloitusnäkymä', researchBadge: 'KOKEELLINEN AI-SOVELLUS', researchDescription: 'Kolmen tekoälyagentin sovellus tuottaa verkkolähteisiin perustuvia kilpailijavertailuja ja markkinakatsauksia. Pydantic-mallit tukevat rakenteista tiedonsiirtoa ja arviointia.', researchDemoNote: 'Julkinen demo sisältää kaksi luettavaa raporttia. Uudet tutkimukset vaativat kutsukoodin API-kustannusten hallitsemiseksi.', wipEyebrow: '04 / KEHITTEILLÄ', wipBadge: 'KEHITTEILLÄ', viewCase: 'Tutustu projektiin',
    aboutText: 'Kehittäjä, tiimipelaaja, pyöräilyn ystävä ja elinikäinen oppija.', contact: 'Ota yhteyttä', contactText: 'Keskustellaan mahdollisuuksista, projekteista ja yhteistyöstä.',
    name: 'Nimesi', email: 'Sähköpostisi', note: 'Mistä haluaisit keskustella?', sending: 'Lähetetään...', sent: 'Kiitos! Viestisi on matkalla Tiinalle ✦', error: 'Viestin lähetys ei onnistunut. Yritä hetken kuluttua uudelleen.', contactRateLimited: 'Viestiraja on hetkeksi täynnä. Kokeile uudelleen myöhemmin.',
    starter: 'Moi! Olen Tiina. Kysy minulta vaikka osaamisestani, projekteistani tai siitä, millainen tiimikaveri olen.',
    unavailable: 'Chatti ei ole juuri nyt saatavilla. Kokeile myöhemmin uudelleen.', rateLimited: 'Olet lähettänyt monta kysymystä lyhyessä ajassa. Kokeile hetken kuluttua uudelleen.', wipTitle: <>Kehit<em>teillä.</em></>, wipIntro: 'Kehitän parhaillani aktiivisesti ha.kuta ja Konkaria kohti julkaisua. Minusta erilaisten projektien ideointi ja tuottaminen on hauskaa ja inspiroivaa.'
  },
  en: {
    nav: ['About', 'Skills', 'Projects', 'Visual work', 'CV', 'Contact'], eyebrow: 'OPEN TO WORK · AI & FULL-STACK',
    title: <>Hi, I’m <em>Tiina.</em><br />I build things<br />that feel like the future.</>,
    intro: 'From visual merchandiser to full-stack developer. I now build LLM apps and am looking for my next opportunity in tech.',
    chatTitle: 'Ask me anything', chatSubtitle: 'CV chatbot · speaking as Tiina', placeholder: 'Type your question...', send: 'Send',
    quick: ['How did you build this CV chatbot?', 'Which technologies do you use in practice?', 'How does your VM background inform your development work?', 'What kind of role are you looking for?'],
    skills: 'Tech universe', projects: 'Selected work', projectLabel: 'FULL-STACK E-COMMERCE', projectTitle: 'Dreamland v2', projectIntro: 'A full-stack jewellery store for a fictional brand — from product discovery to payment confirmation.', projectBody: 'Built customer authentication, category browsing, cart flows, discount coupons, Stripe Checkout, transactional emails and a role-protected admin dashboard for products and sales analytics.', liveDemo: 'Open live demo', viewCode: 'View code', caseStudy: 'Explore project', portfolioCaseLabel: 'CASE STUDY / FULL-STACK AI EXPERIENCE', portfolioTitle: 'Portfolio & AI CV Chat', portfolioDescription: 'My portfolio application, where recruiters can explore my work, download my CV and discuss my experience through an AI chat.', caseAndDemo: 'Explore project and try the chat', researchCaseLabel: 'CASE STUDY / SOURCE-BACKED RESEARCH', researchTitle: 'AI Market Research Assistant', researchAlt: 'AI Market Research Assistant landing view', researchBadge: 'EXPERIMENTAL AI APPLICATION', researchDescription: 'A three-agent application that produces source-backed competitor comparisons and market overviews. Pydantic models support structured data flow and evaluation.', researchDemoNote: 'The public demo includes two readable reports. Creating new research requires an invite code to keep API costs manageable.', wipEyebrow: '04 / IN DEVELOPMENT', wipBadge: 'IN DEVELOPMENT', viewCase: 'Explore project',
    aboutText: 'Developer, team player, cycling enthusiast and lifelong learner.', contact: 'Get in touch', contactText: 'Let’s talk opportunities, projects and collaboration.',
    name: 'Your name', email: 'Your email', note: 'What would you like to talk about?', sending: 'Sending...', sent: 'Thank you! Your message is on its way to Tiina ✦', error: 'Sending failed. Please try again shortly.', contactRateLimited: 'The message limit has been reached for now. Please try again later.',
    starter: 'Hi! I’m Tiina. Ask me about my skills, projects or what I’m like as a teammate.', unavailable: 'Chat is unavailable right now. Please try again soon.', rateLimited: 'You have sent several questions in a short time. Please try again shortly.', wipTitle: <>In <em>development.</em></>, wipIntro: 'I am actively developing two separate applications — ha.ku and Konkari — towards release.'
  }
}

function App() {
  const [language, setLanguage] = useLanguage()
  const [messages, setMessages] = useState([{ role: 'assistant', content: copy[language].starter }])
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [contactState, setContactState] = useState('idle')
  const messagesRef = useRef(null)
  const t = copy[language]

  useEffect(() => {
    const container = messagesRef.current
    if (container) container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  const changeLanguage = (next) => {
    setLanguage(next)
    setMessages([{ role: 'assistant', content: copy[next].starter }])
  }

  async function sendMessage(value = question) {
    const text = value.trim()
    if (!text || loading) return
    const history = messages
    setMessages([...history, { role: 'user', content: text }])
    setQuestion(''); setLoading(true)
    try {
      const response = await fetch(`${API_URL}/api/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, history: history.slice(-16), language }) })
      if (response.status === 429) {
        setMessages((current) => [...current, { role: 'assistant', content: t.rateLimited }])
        return
      }
      if (!response.ok) throw new Error()
      const data = await response.json()
      setMessages((current) => [...current, { role: 'assistant', content: data.message }])
    } catch {
      setMessages((current) => [...current, { role: 'assistant', content: t.unavailable }])
    } finally { setLoading(false) }
  }

  async function sendContact(event) {
    event.preventDefault(); setContactState('sending')
    try {
      const response = await fetch(`${API_URL}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (response.status === 429) { setContactState('rate-limited'); return }
      if (!response.ok) throw new Error()
      setContactState('sent'); setForm({ name: '', email: '', message: '' })
    } catch { setContactState('error') }
  }

  return <main>
    <div className="orb orb-one" /><div className="orb orb-two" /><div className="grid" />
    <nav><a className="logo" href="#top">TS<span>✦</span></a><div className="nav-links">{t.nav.map((item, i) => <a href={['#about','#skills','#projects','/visual-work','/cv','#contact'][i]} key={item}>{item}</a>)}</div><div className="mobile-links"><a href="/visual-work">Visual work <ArrowIcon /></a><a href="/cv">CV <ArrowIcon /></a></div><LanguageSwitch language={language} onChange={changeLanguage} /></nav>
    <section className="hero" id="top"><div className="hero-copy"><p className="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p className="intro">{t.intro}</p><div className="hero-actions"><a className="button primary" href="#contact">{t.contact} <ArrowIcon /></a><a className="button ghost visual-work-mobile-link" href="/visual-work">Visual work <ArrowIcon /></a><a className="button ghost" href="https://github.com/TiinaTuuliaS" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a><a className="button ghost" href="https://www.linkedin.com/in/tiina-siremaa-7589a61b5/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a></div><div className="mini-stats"><span>✦ Tampere, Finland</span><span>◌ Available for opportunities</span></div></div><div className="identity-card"><img className="portrait-photo" src="/tiina-portrait-2026.jpeg" alt="Tiina Siremaa"/><div className="card-glow"/><p>TIINA SIREMAA</p><div className="card-bottom"><span>DEVELOPER<br/>+ CREATIVE</span><span>2026<br/>PORTFOLIO</span></div></div></section>
    <section className="content" id="about"><div className="chat-column"><div className="chat-panel"><div className="panel-head"><div><p className="eyebrow small">AI POWERED</p><h2>{t.chatTitle}</h2></div></div><p className="subtitle">{t.chatSubtitle}</p><div className="messages" ref={messagesRef}>{messages.map((message, index) => <div key={`${message.role}-${index}`} className={`message ${message.role}`}>{message.role === 'assistant' ? <span className="chat-avatar" role="img" aria-label="Tiina kirjoittaa">👩‍💻</span> : <span>YOU</span>}<p>{message.content}</p></div>)}{loading && <div className="typing"><span className="typing-avatar" role="img" aria-label="Tiina kirjoittaa">👩‍💻</span><i/><i/><i/></div>}</div><form className="chat-input" onSubmit={(event) => { event.preventDefault(); sendMessage() }}><input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={t.placeholder} maxLength="4000"/><button disabled={loading}>{t.send} <ArrowIcon direction="up" /></button></form><div className="quick-list">{t.quick.map((item) => <button key={item} onClick={() => sendMessage(item)}>{item}<ArrowIcon /></button>)}</div></div><div className="chat-accent" aria-hidden="true"><span>TS<sup>✦</sup></span><i>✦</i></div></div>
      <aside><section className="about-card"><p className="eyebrow small">01 / ABOUT</p><h2>Human-centred<br/>by nature.</h2><p>{t.aboutText}</p><a href="https://github.com/TiinaTuuliaS" target="_blank" rel="noreferrer">GitHub profile <ArrowIcon /></a></section><section className="skills-card" id="skills"><p className="eyebrow small">02 / {t.skills}</p><div className="skills-groups">{skillGroups.map((group) => <div className={`skill-group${group.exploring ? ' exploring' : ''}`} key={group.title}><h3>{group.title}</h3><div className="skill-cloud">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div></section></aside></section>
    <section className="projects" id="projects"><div className="projects-heading"><p className="eyebrow">03 / {t.projects}</p><h2>Built to be<br /><em>used.</em></h2></div><article className="research-project-card"><div className="research-project-visual"><img src="/research-assistant/overview.png" alt={t.researchAlt} /><span>{t.researchBadge}</span></div><div className="research-project-copy"><p className="eyebrow small">{t.researchCaseLabel}</p><h3>{t.researchTitle}</h3><p>{t.researchDescription}</p><p className="research-demo-note">{t.researchDemoNote}</p><div className="project-stack"><span>React</span><span>FastAPI</span><span>CrewAI</span><span>Pydantic</span><span>SQLite</span><span>Railway</span></div><div className="project-actions"><a className="button primary" href="/projects/research-assistant">{t.caseStudy} <ArrowIcon /></a><a className="button ghost" href="https://airesearchassistant-production-967c.up.railway.app/" target="_blank" rel="noreferrer">{t.liveDemo} <ArrowIcon /></a><a className="button ghost" href="https://github.com/TiinaTuuliaS/ai_research_assistant" target="_blank" rel="noreferrer">{t.viewCode} <ArrowIcon /></a></div></div></article><article className="chatbot-project-card"><div className="chatbot-project-visual"><span>✦</span><p>CV<br />CHAT</p><small>PORTFOLIO / AI</small></div><div className="chatbot-project-copy"><p className="eyebrow small">{t.portfolioCaseLabel}</p><h3>{t.portfolioTitle}</h3><p>{t.portfolioDescription}</p><div className="project-stack"><span>React</span><span>FastAPI</span><span>OpenAI Responses API</span><span>Resend</span><span>Railway</span></div><div className="project-actions"><a className="button primary" href="/projects/cv-chatbot">{t.caseAndDemo} <ArrowIcon /></a><a className="button ghost" href="https://github.com/TiinaTuuliaS/tiina-portfolio" target="_blank" rel="noreferrer">{t.viewCode} <ArrowIcon /></a></div></div></article><article className="project-case"><div className="project-visual" aria-label="Dreamland v2 visual identity"><div className="project-star">✦</div><p>DREAMLAND</p><span>SOFT FUTURE<br />JEWELRY</span><div className="project-orb project-orb-one" /><div className="project-orb project-orb-two" /><div className="project-ring" /></div><div className="project-copy"><p className="eyebrow small">{t.projectLabel}</p><h3>{t.projectTitle}</h3><p className="project-intro">{t.projectIntro}</p><p className="project-body">{t.projectBody}</p><div className="project-stack">{['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Cloudinary'].map((skill) => <span key={skill}>{skill}</span>)}</div><div className="project-actions"><a className="button primary" href="https://verkkokauppa-projekti.onrender.com/" target="_blank" rel="noreferrer">{t.liveDemo} <ArrowIcon /></a><a className="button ghost" href="https://github.com/TiinaTuuliaS/dreamland-v2" target="_blank" rel="noreferrer">{t.viewCode} <ArrowIcon /></a><a className="button ghost" href="/projects/dreamland-v2">{t.caseStudy} <ArrowIcon /></a></div></div></article></section>
    <section className="currently-building"><div className="currently-building-heading"><p className="eyebrow">{t.wipEyebrow}</p><h2>{t.wipTitle}</h2><p>{t.wipIntro}</p></div><div className="wip-project-grid">{workInProgress.map((project) => <article className="wip-project-card" key={project.title}><div className="wip-project-image"><img src={project.image} alt={`${project.title} ${language === 'fi' ? 'sovelluksen näkymä' : 'application view'}`} /><span>{t.wipBadge}</span></div><div className="wip-project-copy"><p className="eyebrow small">{project.eyebrow[language]}</p><h3>{project.title}</h3><p>{project.description[language]}</p><div className="project-stack">{project.stack.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="project-actions"><a className="button primary" href={project.href}>{t.viewCase} <ArrowIcon /></a><a className="button ghost" href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a></div></div></article>)}</div></section>
    <section className="contact" id="contact"><div><p className="eyebrow">05 / CONTACT</p><h2>{t.contact}</h2><p>{t.contactText}</p></div><form onSubmit={sendContact}><input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder={t.name}/><input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder={t.email}/><textarea required value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} placeholder={t.note}/><button className="button primary" disabled={contactState === 'sending'}>{contactState === 'sending' ? t.sending : <>{t.contact} <ArrowIcon /></>}</button>{contactState === 'sent' && <p className="form-status success">{t.sent}</p>}{contactState === 'error' && <p className="form-status error">{t.error}</p>}{contactState === 'rate-limited' && <p className="form-status error">{t.contactRateLimited}</p>}</form></section>
    <footer><span>© 2026 TIINA SIREMAA</span><span>BUILT WITH CURIOSITY ✦</span></footer>
  </main>
}

export default App
