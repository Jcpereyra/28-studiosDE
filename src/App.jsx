import { useEffect, useState } from 'react'
import homeEntry from './assets/homeEntry.jpeg'
import websiteConcept from './assets/website-concept.svg'
import webAppConcept from './assets/web-app-concept.svg'
import mobileAppConcept from './assets/mobile-app-concept.svg'
import softwareSystemConcept from './assets/software-system-concept.svg'
import pricingData from './data/plans.json'
import './App.css'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://service.28-studios.com'
const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL || `${API_BASE_URL}/api/contact`
const CONTACT_EMAIL = 'info@28-studios.com'

const services = [
  {
    name: 'Websites',
    label: 'Websites',
    description: 'Eine durchdachte Website, die Ihr Unternehmen überzeugend präsentiert und Anfragen fördert.',
  },
  {
    name: 'Web apps',
    label: 'Webanwendungen',
    description: 'Eine Webanwendung, die auf die Arbeitsweise Ihrer Kundschaft und Ihres Teams abgestimmt ist.',
  },
  {
    name: 'Mobile apps',
    label: 'Mobile Apps',
    description: 'Eine durchdachte mobile Anwendung, die sich auf dem Smartphone Ihrer Kundschaft zu Hause fühlt.',
  },
  {
    name: 'Full software systems',
    label: 'Komplette Softwaresysteme',
    description: 'Das vernetzte Produkt, Backend und die Integrationen hinter einer größeren Idee.',
  },
]

const projects = [
  {
    title: 'Websites',
    eyebrow: 'WEBDESIGN & ENTWICKLUNG',
    image: websiteConcept,
    alt: 'Konzeptvorschau einer Website',
    description: 'Ein überzeugender erster Eindruck mit einem klaren Weg zur Kontaktaufnahme.',
    service: 'Websites',
  },
  {
    title: 'Webanwendungen',
    eyebrow: 'PRODUKTDESIGN & ENTWICKLUNG',
    image: webAppConcept,
    alt: 'Konzeptvorschau einer Webanwendung',
    description: 'Nützliche digitale Werkzeuge, durchdacht für Ihre Kundschaft und Ihr Team entwickelt.',
    service: 'Web apps',
  },
  {
    title: 'Mobile Apps',
    eyebrow: 'IOS- & ANDROID-ANWENDUNGEN',
    image: mobileAppConcept,
    alt: 'Konzeptvorschau einer mobilen App',
    description: 'Ein intuitives App-Erlebnis, das Ihren Service immer griffbereit macht.',
    service: 'Mobile apps',
  },
  {
    title: 'Komplette Systeme',
    eyebrow: 'SOFTWARE & INTEGRATIONEN',
    image: softwareSystemConcept,
    alt: 'Konzeptvorschau eines vernetzten Softwaresystems',
    description: 'Eine zuverlässige Grundlage, die Ihr Produkt, Ihre Daten und Arbeitsabläufe verbindet.',
    service: 'Full software systems',
  },
]

const pageTitles = {
  '/': 'Startseite',
  '/about': 'Über mich',
  '/projects': 'Projekte',
  '/pricing': 'Preise',
  '/contact': 'Kontakt',
}

const pageSeo = {
  '/': {
    title: '28 Studios | Individuelle Websites, Apps & Software',
    description: '28 Studios entwickelt individuelle Websites, Webanwendungen, mobile Apps und Softwaresysteme für ambitionierte Unternehmen.',
    keywords: 'Webdesign, Website Entwicklung, Webanwendungen, App Entwicklung, individuelle Software, Freelancer, 28 Studios',
  },
  '/about': {
    title: 'Über 28 Studios | Ihr unabhängiger Digitalpartner',
    description: 'Lernen Sie Juan Carlos Pereyra de Leon kennen, einen freiberuflichen Entwickler für durchdachte digitale Produkte.',
    keywords: 'Über 28 Studios, Digitalstudio, freiberuflicher Softwareentwickler, Webdesign',
  },
  '/projects': {
    title: 'Digitale Projekte | Websites, Apps & Softwaresysteme',
    description: 'Entdecken Sie Konzepte für Websites, Webanwendungen, mobile Apps und individuelle Software von 28 Studios.',
    keywords: 'Website Projekte, Webanwendungen, App Design, individuelle Softwaresysteme, Produktentwicklung',
  },
  '/pricing': {
    title: 'Preise | Pakete für Websites, Apps & Software',
    description: 'Vergleichen Sie die Einstiegspreise von Plan A, B und C für Websites, digitale Produkte und individuelle Software.',
    keywords: 'Website Preise, App Entwicklung Kosten, Software Kosten, Webentwickler Preise',
  },
  '/contact': {
    title: 'Kontakt | Starten Sie Ihr Softwareprojekt',
    description: 'Kontaktieren Sie Juan Carlos von 28 Studios für Ihre Website, Webanwendung, mobile App oder individuelle Software.',
    keywords: 'Webentwickler Kontakt, Website Anfrage, App Entwicklung Anfrage, 28 Studios Kontakt',
  },
}



function formatPrice(price, currency) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price)
}

function normalizePath(path) {
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`
  return withLeadingSlash.replace(/\/+$/, '') || '/'
}

function getCurrentPath() {
  return normalizePath(window.location.hash.slice(1))
}

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LocalLink({ to, navigate, onBeforeNavigate, className, children, ...attributes }) {
  const handleClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onBeforeNavigate?.()
    navigate(to)
  }

  return <a href={`#${to}`} className={className} onClick={handleClick} {...attributes}>{children}</a>
}

function PageIntro({ eyebrow, title, highlight, description }) {
  return (
    <div className="page-intro reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title} <span>{highlight}</span></h1>
      {description && <p className="page-intro-description">{description}</p>}
    </div>
  )
}

function ProjectGrid({ navigate, setSelectedService }) {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <article className={`project-card reveal project-card-${index + 1}`} key={project.title}>
          <div className="project-image-wrap">
            <img src={project.image} alt={project.alt} loading="lazy" />
            <span className="concept-label">KONZEPTVORSCHAU</span>
          </div>
          <div className="project-card-content">
            <p className="eyebrow">{project.eyebrow}</p>
            <div className="project-card-title">
              <h2>{project.title}</h2>
              <LocalLink
                to="/pricing"
                navigate={navigate}
                onBeforeNavigate={() => setSelectedService(project.service)}
                className="round-arrow"
                aria-label={`Preise für ${project.title} ansehen`}
              >
                <ArrowIcon diagonal />
              </LocalLink>
            </div>
            <p>{project.description}</p>
          </div>
        </article>
      ))}
    </div>
  )
}




function HomePage({ navigate, setSelectedService }) {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="eyebrow-dot" /> UNABHÄNGIGES DIGITALSTUDIO</p>
          <h1>Große Ideen verdienen <span>bessere Software.</span></h1>
          <p className="hero-intro">
            Websites, Apps und komplette Softwaresysteme — auf Ihr Unternehmen zugeschnitten und für Ihr Wachstum entwickelt.
          </p>
          <div className="hero-actions">
            <LocalLink className="button button-dark" to="/projects" navigate={navigate}>Leistungen entdecken <ArrowIcon /></LocalLink>
            <LocalLink className="text-link" to="/about" navigate={navigate}>Ihren Digitalpartner kennenlernen <ArrowIcon diagonal /></LocalLink>
          </div>
          <div className="hero-footnote">
            <span className="availability-dot" />
            <span>Ein Ansprechpartner. Von der ersten Idee bis zum Start.</span>
          </div>
        </div>
        <div className="hero-art reveal">
          <img
            className="hero-entry-image"
            src={homeEntry}
            alt="Menschen arbeiten gemeinsam an Website- und Softwareentwürfen"
          />
        </div>
      </section>

      <div className="service-ribbon" aria-label="Leistungen">
        <div className="service-ribbon-inner">
          <span>WEBDESIGN</span><i /><span>WEBANWENDUNGEN</span><i /><span>MOBILE APPS</span><i /><span>SOFTWARESYSTEME</span>
        </div>
      </div>

      <section className="home-services section-shell section-space">
        <div className="projects-heading reveal">
          <div>
            <p className="eyebrow">EIN STUDIO, EIN GANZES PRODUKT</p>
            <h2>Was möchten Sie <span>entwickeln?</span></h2>
          </div>
          <LocalLink className="text-link" to="/projects" navigate={navigate}>Alle Leistungen ansehen <ArrowIcon /></LocalLink>
        </div>
        <div className="home-service-grid">
          {services.map((service, index) => (
            <button
              className="home-service-card reveal"
              type="button"
              key={service.name}
              onClick={() => {
                setSelectedService(service.name)
                navigate('/projects')
              }}
            >
              <span className="service-number">0{index + 1}</span>
              <span className="home-service-title">{service.label}</span>
              <span className="home-service-description">{service.description}</span>
              <span className="service-card-arrow"><ArrowIcon diagonal /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-offer">
        <div className="section-shell home-offer-inner reveal">
          <div>
            <p className="eyebrow">TRANSPARENTE EINSTIEGSPREISE</p>
            <h2>Persönlich im Kontakt.<br /><span>Erfahren in der Umsetzung.</span></h2>
          </div>
          <LocalLink className="button button-light" to="/pricing" navigate={navigate}>Plan A, B & C vergleichen <ArrowIcon /></LocalLink>
        </div>
      </section>
    </>
  )
}

function AboutPage({ navigate }) {
  return (
    <section className="about-page section-shell section-space">
      <PageIntro
        eyebrow="ÜBER 28 STUDIOS"
        title="Bewusst unabhängig."
        highlight="Ganz auf Sie ausgerichtet."
        description="Eine direkte, durchdachte Zusammenarbeit für Unternehmen, die ihren nächsten digitalen Schritt gehen möchten."
      />
      <div className="about-page-body">
        <div className="about-page-lead reveal">
          <p className="eyebrow">EIN KLEINES STUDIO FÜR GROSSE ZIELE</p>
          <h2>Gute Software sollte<br /><span>Dinge einfacher machen.</span></h2>
        </div>
        <div className="about-page-copy reveal">
          <p className="about-lead">Keine langen Abstimmungswege und keine Lösungen von der Stange. Stattdessen eine direkte Zusammenarbeit, die Ihre Idee in ein digitales Produkt verwandelt, das Menschen gerne nutzen.</p>
          <p className="about-detail">28 Studios ist ein unabhängiges freiberufliches Studio für Strategie, Design und Entwicklung. Beginnen Sie mit einem klaren Briefing und entwickeln Sie die passende Lösung in Ihrem Tempo.</p>
        </div>
      </div>
      <div className="process-row reveal">
        <div className="process-step"><span>01</span><div><h3>Ziele klären</h3><p>Wir beginnen mit Ihren Zielen, Ihrer Kundschaft und Ihrer Vorstellung von Erfolg.</p></div></div>
        <div className="process-step"><span>02</span><div><h3>Ideen umsetzen</h3><p>Durchdachtes Design und zuverlässige Entwicklung nach Ihrem Briefing.</p></div></div>
        <div className="process-step"><span>03</span><div><h3>Weiter wachsen</h3><p>Eine reibungslose Übergabe und Raum für weitere Verbesserungen.</p></div></div>
      </div>
      <div className="about-cta reveal">
        <div><p className="eyebrow">UNVERBINDLICH INS GESPRÄCH KOMMEN</p><h2>Haben Sie eine Idee?</h2></div>
        <LocalLink className="button button-dark" to="/contact" navigate={navigate}>Erzählen Sie mir davon <ArrowIcon /></LocalLink>
      </div>
    </section>
  )
}

function ProjectsPage({ navigate, setSelectedService }) {
  return (
    <section className="projects-section projects-page section-space">
      <div className="section-shell">
        <PageIntro
          eyebrow="WAS KÖNNEN WIR GEMEINSAM ENTWICKELN?"
          title="Wählen Sie Ihren nächsten"
          highlight="Schritt."
          description="Wählen Sie einen Ausgangspunkt. Die Konzepte zeigen, welche digitalen Produkte für Ihre Ziele entstehen können."
        />
        <ProjectGrid navigate={navigate} setSelectedService={setSelectedService} />
        <p className="projects-note reveal">Dies sind Konzeptvorschauen und keine Kundenprojekte. <LocalLink to="/contact" navigate={navigate}>Erzählen Sie mir von Ihrer Idee <ArrowIcon diagonal /></LocalLink></p>
      </div>
    </section>
  )
}
function PlanCards({ navigate, plans, monthlyFeeType }) {
  return (
    <div className="pricing-grid">
      {plans.map((plan) => (
        <article className={`price-card reveal${plan.featured ? ' price-card-featured' : ''}`} key={plan.name}>
          <div className="plan-topline">
            <span>{plan.name}</span>
            {plan.featured && <span className="popular-tag">AM BELIEBTESTEN</span>}
          </div>
          <h2>{plan.title}</h2>
          <p className="plan-description">{plan.description}</p>
          <div className="price">{formatPrice(plan.price, plan.currency)}<span>+</span></div>
          <p className="price-note">{plan.priceNote}</p>
          <div className="monthly-fee">
            <span>{monthlyFeeType}</span>
            <strong>{formatPrice(plan.monthlyFee, plan.currency)}<small> / Monat</small></strong>
          </div>
          <LocalLink
            to="/contact"
            navigate={navigate}
            className={plan.featured ? 'button button-accent' : 'button button-outline'}
          >
            Dieses Paket besprechen <ArrowIcon />
          </LocalLink>
          <div className="plan-divider" />
          <p className="includes-label">EIN GUTER AUSGANGSPUNKT</p>
          <ul>
            {plan.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}
          </ul>
        </article>
      ))}
    </div>
  )
}

function PricingPage({ navigate, selectedService, setSelectedService }) {
  const selected = services.find((service) => service.name === selectedService) ?? services[0]

  return (
    <section className="pricing-section pricing-page section-space">
      <div className="section-shell">
        <PageIntro
          eyebrow="TRANSPARENTE EINSTIEGSPREISE"
          title="Wählen Sie ein Paket."
          highlight="Passen Sie es an."
          description="Jedes Projekt ist anders. Diese Einstiegspreise erleichtern die Planung. Umfang und Preis werden vor Beginn vereinbart."
        />
        <div className="plan-picker reveal" aria-label="Wählen Sie Ihre Projektart">
          <span>Ich suche</span>
          {services.map((service) => (
            <button
              type="button"
              className={selectedService === service.name ? 'is-selected' : ''}
              aria-pressed={selectedService === service.name}
              key={service.name}
              onClick={() => setSelectedService(service.name)}
            >
              {service.label}
            </button>
          ))}
        </div>
        <p className="selected-service-copy reveal" aria-live="polite">{selected.description}</p>
        <PlanCards navigate={navigate} plans={pricingData.plans} monthlyFeeType={pricingData.monthlyFeeType} />
        <p className="pricing-footnote reveal">Nicht sicher, welches Paket passt? <LocalLink to="/contact" navigate={navigate}>Erzählen Sie mir von Ihrer Idee <ArrowIcon diagonal /></LocalLink></p>
      </div>
    </section>
  )
}

function ContactPage({ initialProject }) {
  return (
    <section className="contact-page section-shell section-space">
      <PageIntro
        eyebrow="LASSEN SIE UNS ÜBER IHR PROJEKT SPRECHEN"
        title="Gute Ideen beginnen"
        highlight="mit einem Gespräch."
        description="Erzählen Sie mir von Ihrem Vorhaben. Ihre Nachricht geht direkt an 28 Studios, und ich antworte per E-Mail."
      />
      <div className="contact-layout">
        <div className="contact-form-wrap reveal">
          <ContactForm initialProject={initialProject} />
        </div>
        <aside className="contact-aside reveal">
          <p className="eyebrow">PERSÖNLICHER KONTAKT STATT VERTRIEBSTEAM</p>
          <h2>Gemeinsam finden wir<br /><span>den nächsten Schritt.</span></h2>
          <p>Teilen Sie mir mit, was Sie bereits wissen. Ihre Anfrage ist unverbindlich.</p>
          <div className="contact-email">
            <span>Lieber per E-Mail?</span>
            <a href="mailto:info@28-studios.com">info@28-studios.com <ArrowIcon diagonal /></a>
          </div>
          <div className="contact-aside-note"><span className="availability-dot" /> Direkter Kontakt zum Entwickler</div>
        </aside>
      </div>
    </section>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('Websites')
  const [currentPath, setCurrentPath] = useState(getCurrentPath)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [consent, setConsent] = useState(() => window.localStorage.getItem('28-studios-cookie-choice'))
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const currentPage = pageTitles[currentPath] ? currentPath : '/'

  const navigate = (path) => {
    const nextPath = normalizePath(path)
    if (nextPath !== getCurrentPath()) {
      window.location.hash = nextPath
    }
    setCurrentPath(nextPath)
    setMenuOpen(false)
    setShowBackToTop(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(getCurrentPath())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const metadata = pageSeo[currentPage]
    document.title = metadata.title
    document.querySelector('meta[name="description"]').setAttribute('content', metadata.description)
    document.querySelector('meta[name="keywords"]').setAttribute('content', metadata.keywords)
    document.querySelector('meta[property="og:title"]').setAttribute('content', metadata.title)
    document.querySelector('meta[property="og:description"]').setAttribute('content', metadata.description)
    document.querySelector('meta[name="twitter:title"]').setAttribute('content', metadata.title)
    document.querySelector('meta[name="twitter:description"]').setAttribute('content', metadata.description)
  }, [currentPage])

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 420)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [currentPage])

  const saveConsent = (choice) => {
    window.localStorage.setItem('28-studios-cookie-choice', choice)
    setConsent(choice)
    setPreferencesOpen(false)
  }

  const navItems = [
    { path: '/', name: 'Startseite' },
    { path: '/about', name: 'Über mich' },
    { path: '/projects', name: 'Projekte' },
    { path: '/pricing', name: 'Preise' },
  ]

  return (
    <>
      <header className="site-header">
        <LocalLink className="brand" to="/" navigate={navigate} aria-label="28 Studios Startseite">
          <span className="brand-mark">28</span>
          <span className="brand-name">STUDIOS<span className="brand-period">.</span></span>
        </LocalLink>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Navigationsmenü schließen' : 'Navigationsmenü öffnen'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Hauptnavigation">
          {navItems.map((item) => (
            <LocalLink
              key={item.path}
              to={item.path}
              navigate={navigate}
              aria-current={currentPage === item.path ? 'page' : undefined}
            >
              {item.name}
            </LocalLink>
          ))}
          <LocalLink className="nav-contact" to="/contact" navigate={navigate} aria-current={currentPage === '/contact' ? 'page' : undefined}>
            Kontakt <ArrowIcon diagonal />
          </LocalLink>
        </nav>
      </header>

      <main key={currentPage}>
        {currentPage === '/' && <HomePage navigate={navigate} setSelectedService={setSelectedService} />}
        {currentPage === '/about' && <AboutPage navigate={navigate} />}
        {currentPage === '/projects' && <ProjectsPage navigate={navigate} setSelectedService={setSelectedService} />}
        {currentPage === '/pricing' && <PricingPage
    navigate={navigate}
    selectedService={selectedService}
    setSelectedService={setSelectedService}
  />}
        {currentPage === '/contact' && <ContactPage initialProject={selectedService} />}
      </main>

      <footer className="site-footer section-shell">
        <LocalLink className="brand footer-brand" to="/" navigate={navigate} aria-label="28 Studios Startseite">
          <span className="brand-mark">28</span>
          <span className="brand-name">STUDIOS<span className="brand-period">.</span></span>
        </LocalLink>
        <p>Unabhängig im Denken. Bereit für morgen.</p>
        <div className="footer-links">
          <a href="mailto:info@28-studios.com">Email</a>
          <LocalLink to="/contact" navigate={navigate}>Kontakt <ArrowIcon diagonal /></LocalLink>
        </div>
        <span className="copyright">© {new Date().getFullYear()} 28 Studios</span>
      </footer>

      {showBackToTop && (
        <button className="back-to-top" type="button" aria-label="Nach oben scrollen" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="m5 12 5-5 5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      )}

      {!consent && (
        <aside className="cookie-banner" aria-label="Cookie-Einstellungen">
          <div className="cookie-copy">
            <span className="cookie-icon" aria-hidden="true">✳</span>
            <div>
              <strong>Ihre Privatsphäre, Ihre Entscheidung.</strong>
              <p>Diese Website speichert Ihre Cookie-Auswahl. Es sind keine Analyse- oder Werbe-Cookies aktiv.</p>
            </div>
          </div>
          <div className="cookie-actions">
            <button type="button" className="cookie-settings-button" onClick={() => setPreferencesOpen(true)}>Einstellungen</button>
            <button type="button" className="cookie-essential-button" onClick={() => saveConsent('essential')}>Nur notwendige</button>
            <button type="button" className="cookie-accept-button" onClick={() => saveConsent('all')}>Alle erlauben</button>
          </div>
        </aside>
      )}

      {preferencesOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setPreferencesOpen(false)
        }}>
          <section className="preferences-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
            <button className="modal-close" type="button" aria-label="Cookie-Einstellungen schließen" onClick={() => setPreferencesOpen(false)}>×</button>
            <p className="eyebrow">IHRE PRIVATSPHÄRE</p>
            <h2 id="cookie-title">Cookie-Einstellungen</h2>
            <p>Diese Website verwendet derzeit keine Analyse- oder Werbe-Cookies. Ihre Auswahl wird in diesem Browser gespeichert.</p>
            <div className="essential-row"><span><strong>Notwendiger Speicher</strong><small>Speichert Ihre Cookie-Auswahl</small></span><span className="always-on">Immer aktiv</span></div>
            <div className="modal-actions">
              <button type="button" className="button button-outline" onClick={() => saveConsent('essential')}>Nur notwendige</button>
              <button type="button" className="button button-dark" onClick={() => saveConsent('all')}>Alle erlauben</button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}


function ContactFallbackModal({ formData, onClose }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const handleKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const projectLabel = services.find((service) => service.name === formData.projectType)?.label ?? formData.projectType
  const subject = `Projektanfrage: ${projectLabel}`
  const body = `Hallo,\n\n${formData.message.slice(0, 1400)}\n\n${formData.name}`
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="preferences-modal" role="dialog" aria-modal="true" aria-labelledby="contact-fallback-title">
        <button className="modal-close" type="button" aria-label="Schließen" onClick={onClose}>×</button>
        <p className="eyebrow">KONTAKTDIENST NICHT ERREICHBAR</p>
        <h2 id="contact-fallback-title">Ihre Nachricht wurde nicht gesendet</h2>
        <p>Der Kontaktdienst ist derzeit nicht erreichbar. Sie können mir direkt schreiben:</p>
        <a className="fallback-email" href={mailto}>{CONTACT_EMAIL}</a>
        <p className="fallback-hint">Ihr Text bleibt im Formular erhalten. Die E-Mail-Schaltfläche übernimmt ihn für Sie.</p>
        <div className="modal-actions">
          <button type="button" className="button button-outline" onClick={copyEmail}>{copied ? 'Kopiert ✓' : 'Adresse kopieren'}</button>
          <a className="button button-dark" href={mailto}>E-Mail schreiben <ArrowIcon /></a>
        </div>
      </section>
    </div>
  )
}

function ContactForm({ initialProject }) {
  const emptyForm = { name: '', email: '', projectType: initialProject, message: '', website: '' }
  const [formData, setFormData] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [submissionError, setSubmissionError] = useState('')
  const [serverDown, setServerDown] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setSubmissionMessage('')
    setSubmissionError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmissionMessage('')
    setSubmissionError('')

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 10000)

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', // needed so the browser keeps the anti-spam cooldown cookie
        body: JSON.stringify(formData),
        signal: controller.signal,
      })

      if (response.ok) {
        setSubmissionMessage('Vielen Dank — Ihre Nachricht wurde gesendet. Ich melde mich bald bei Ihnen.')
        setFormData(emptyForm)
      } else if (response.status === 429) {
        setSubmissionError(`Sie haben vor Kurzem bereits eine Nachricht gesendet. Ich antworte so bald wie möglich. Sie können auch an ${CONTACT_EMAIL} schreiben.`)
      } else if (response.status >= 400 && response.status < 500) {
        setSubmissionError('Bitte überprüfen Sie Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht und versuchen Sie es erneut.')
      } else {
        setServerDown(true) // 5xx, including Cloudflare 502/530 when the origin server is down
      }
    } catch {
      setServerDown(true) // network error, timeout or blocked request
    } finally {
      window.clearTimeout(timeout)
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label className="form-field">
            <span>Ihr Name</span>
            <input name="name" autoComplete="name" value={formData.name} onChange={updateField} required maxLength={100} />
          </label>
          <label className="form-field">
            <span>E-Mail-Adresse</span>
            <input name="email" type="email" autoComplete="email" value={formData.email} onChange={updateField} required maxLength={254} />
          </label>
        </div>
        <label className="form-field">
          <span>Was möchten Sie entwickeln?</span>
          <select name="projectType" value={formData.projectType} onChange={updateField} required>
            {services.map((service) => <option value={service.name} key={service.name}>{service.label}</option>)}
          </select>
        </label>
        <label className="form-field">
          <span>Erzählen Sie mir von Ihrem Projekt</span>
          <textarea name="message" value={formData.message} onChange={updateField} required minLength={10} maxLength={4000} rows={6} placeholder="Was möchten Sie entwickeln und was bedeutet Erfolg für Sie?" />
        </label>
        {/* honeypot: invisible to people, bots tend to fill it */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
          <label>Dieses Feld leer lassen
            <input name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={updateField} />
          </label>
        </div>
        <p className="form-privacy">Ihre Angaben werden nur zur Beantwortung Ihrer Anfrage an 28 Studios übermittelt.</p>
        {submissionMessage && <p className="form-feedback form-success" role="status">{submissionMessage}</p>}
        {submissionError && <p className="form-feedback form-error" role="alert">{submissionError}</p>}
        <button className="button button-dark form-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Nachricht wird gesendet…' : 'Anfrage senden'} <ArrowIcon />
        </button>
      </form>
      {serverDown && <ContactFallbackModal formData={formData} onClose={() => setServerDown(false)} />}
    </>
  )
}

export default App
