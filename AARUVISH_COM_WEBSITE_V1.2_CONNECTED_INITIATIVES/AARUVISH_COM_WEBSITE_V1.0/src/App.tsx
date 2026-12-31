import { useEffect, useState } from 'react'
import { InitiativePage } from './InitiativePages'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, Search, ShoppingBag,
  UserRound, Leaf, ShieldCheck, Handshake, Sprout, X, ChevronLeft,
  ChevronRight, Languages
} from 'lucide-react'

const initiatives = [
  {
    id: 'soil-to-soul',
    number: '01',
    name: 'Soil to Soul',
    line: 'Nurturing the soil, enriching agricultural livelihoods.',
    description: 'Natural farming products and agricultural solutions that support a more sustainable relationship with the land.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85',
    type: 'Products',
  },
  {
    id: 'mushroom-mantra',
    number: '02',
    name: 'Mushroom Mantra',
    line: 'Cultivating opportunities through mushroom farming.',
    description: 'Fresh mushrooms, dried mushrooms and carefully developed mushroom value-added products.',
    image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=1400&q=85',
    type: 'Products',
  },
  {
    id: 'harvest-to-heritage',
    number: '03',
    name: 'Harvest to Heritage',
    line: 'Transforming harvests into value-added products.',
    description: 'Dried vegetables, fruits and powders that bring agricultural produce into convenient everyday forms.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1400&q=85',
    type: 'Products',
  },
  {
    id: 'wisdom-to-wings',
    number: '04',
    name: 'Wisdom to Wings',
    line: 'Knowledge, confidence and opportunities.',
    description: 'Coaching, entrance preparation and educational guidance designed to support students on their next step.',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=85',
    type: 'Programmes',
  },
  {
    id: 'earth-to-essence',
    number: '05',
    name: 'Earth to Essence',
    line: 'From agricultural produce to everyday nourishment.',
    description: 'Agricultural produce, grains, flours and thoughtfully developed food formulations.',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1400&q=85',
    type: 'Products',
  },
]

const featured = [
  { initiative: 'Soil to Soul', name: 'Natural farming products', image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80', kind: 'Explore products' },
  { initiative: 'Mushroom Mantra', name: 'Fresh mushrooms', image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=900&q=80', kind: 'Explore products' },
  { initiative: 'Harvest to Heritage', name: 'Green chilli powder', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80', kind: 'Explore products' },
  { initiative: 'Wisdom to Wings', name: 'ICAR UG preparation', image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80', kind: 'Explore programme' },
  { initiative: 'Earth to Essence', name: 'Panchratan Atta', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80', kind: 'Explore products' },
]

function App() {
  const [active, setActive] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hindi, setHindi] = useState(false)
  const [pageId, setPageId] = useState<string | null>(() => window.location.hash.startsWith('#initiative/') ? window.location.hash.replace('#initiative/', '') : null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % initiatives.length), 5000)
    return () => window.clearInterval(timer)
  }, [])

  const slide = initiatives[active]
  const openInitiative = (id: string) => { window.location.hash = `initiative/${id}`; setPageId(id); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const closeInitiative = () => { window.location.hash = 'home'; setPageId(null); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  useEffect(() => { const syncHash = () => setPageId(window.location.hash.startsWith('#initiative/') ? window.location.hash.replace('#initiative/', '') : null); window.addEventListener('hashchange', syncHash); return () => window.removeEventListener('hashchange', syncHash) }, [])
  if (pageId) return <InitiativePage id={pageId} onBack={closeInitiative} />
  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a className="brand" href="#home" aria-label="AARUVISH home">
          <span className="brand-mark"><Sprout size={24} strokeWidth={1.7} /></span>
          <span>AARUVISH<span className="brand-dot">.</span><small>FROM SOIL TO POSSIBILITIES</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#initiatives">Initiatives</a>
          <a href="#join">Registration</a>
          <a href="#contact">Enquiry</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button language-button" onClick={() => setHindi(!hindi)} aria-label="Switch language"><Languages size={18}/><span>{hindi ? 'हिन्दी' : 'EN'}</span></button>
          <button className="icon-button" aria-label="Search" onClick={() => goTo('offerings')}><Search size={19}/></button>
          <button className="icon-button" aria-label="Shopping cart" onClick={() => goTo('offerings')}><ShoppingBag size={19}/></button>
          <button className="icon-button account-button" aria-label="My account" onClick={() => goTo('join')}><UserRound size={19}/></button>
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <div className="mobile-nav">
          {['Home','Initiatives','Registration','Enquiry','Contact'].map((item) => <button key={item} onClick={() => goTo(item === 'Home' ? 'home' : item === 'Initiatives' ? 'initiatives' : item === 'Registration' ? 'join' : 'contact')}>{item}</button>)}
        </div>}
      </header>

      <main>
        <section className="hero" id="home" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,35,22,.78) 0%, rgba(10,35,22,.43) 48%, rgba(10,35,22,.08) 100%), url("${slide.image}")` }}>
          <div className="hero-content">
            <p className="eyebrow light-eyebrow">AARUVISH · ONE BRAND, FIVE INITIATIVES</p>
            <p className="hero-number">0{active + 1} / 05 — {slide.name}</p>
            <h1>{hindi ? 'साथ बढ़ें।' : 'Growing Together.'}<br/><em>{hindi ? 'संभावनाएँ बनाएँ।' : 'Creating Possibilities.'}</em></h1>
            <p className="hero-subtitle">{hindi ? 'मिट्टी से कौशल तक, सीखने से आजीविका तक।' : 'From Soil to Skills, From Learning to Livelihoods.'}</p>
            <p className="hero-description">{slide.line}</p>
            <button className="button button-gold" onClick={() => openInitiative(slide.id)}>Explore {slide.name} <ArrowUpRight size={17}/></button>
          </div>
          <div className="hero-controls">
            <button className="slider-arrow" onClick={() => setActive((active + initiatives.length - 1) % initiatives.length)} aria-label="Previous slide"><ChevronLeft/></button>
            <div className="slider-dots">{initiatives.map((item, index) => <button key={item.id} className={active === index ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Show ${item.name}`} />)}</div>
            <button className="slider-arrow" onClick={() => setActive((active + 1) % initiatives.length)} aria-label="Next slide"><ChevronRight/></button>
          </div>
          <div className="hero-side-label">PURPOSE · PEOPLE · POSSIBILITIES</div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15}/> Discover our story</a>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="intro-image image-frame">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1500&q=85" alt="Agricultural landscape" />
            <span className="image-note">GROWING WITH PURPOSE</span>
          </div>
          <div className="intro-copy">
            <p className="eyebrow">A LITTLE ABOUT US</p>
            <h2>Growing together.<br/><em>Creating possibilities.</em></h2>
            <p>AARUVISH brings together natural agriculture, mushroom cultivation, food processing, education and agricultural products under one connected identity.</p>
            <p>Through five initiatives, we aim to connect knowledge, innovation and livelihood opportunities.</p>
            <a className="text-link" href="#initiatives">Discover our initiatives <ArrowRight size={16}/></a>
          </div>
        </section>

        <section className="initiatives-section" id="initiatives">
          <div className="section-wrap">
            <div className="section-heading">
              <div><p className="eyebrow">FIVE PATHWAYS · ONE VISION</p><h2>Explore our <em>initiatives.</em></h2></div>
              <p>Distinct areas of work, connected by a shared commitment to quality, opportunity and sustainability.</p>
            </div>
            <div className="initiative-list">
              {initiatives.map((item, index) => <article className={`initiative-row ${index % 2 ? 'reverse' : ''}`} key={item.id}>
                <a className="initiative-photo" href={`#initiative/${item.id}`} onClick={(event) => { event.preventDefault(); openInitiative(item.id) }} aria-label={`Open ${item.name} initiative page`}>
                  <img src={item.image} alt={item.name}/>
                  <span className="photo-number">{item.number}</span>
                </a>
                <div className="initiative-copy">
                  <p className="eyebrow">{item.type} · INITIATIVE {item.number}</p>
                  <h3>{item.name}</h3>
                  <p className="initiative-line">{item.line}</p>
                  <p>{item.description}</p>
                  <button className="text-link" onClick={() => openInitiative(item.id)}>Explore initiative <ArrowUpRight size={16}/></button>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="offerings-section section-wrap" id="offerings">
          <div className="section-heading">
            <div><p className="eyebrow">A FIRST LOOK</p><h2>Discover what <em>we offer.</em></h2></div>
            <p>Explore selected products and programmes from across the AARUVISH initiatives.</p>
          </div>
          <div className="offering-grid">
            {featured.map((item) => <article className="offering-card" key={item.initiative}>
              <div className="offering-image"><img src={item.image} alt={item.name}/><span>{item.initiative}</span></div>
              <div className="offering-info"><h3>{item.name}</h3><button className="offering-open" onClick={() => openInitiative(initiatives.find((initiative) => initiative.name === item.initiative)?.id || 'soil-to-soul')}>{item.kind} <ArrowUpRight size={14}/></button></div>
            </article>)}
          </div>
          <p className="availability-note">Product prices, pack sizes and availability will be displayed on the relevant initiative pages when confirmed.</p>
        </section>

        <section className="values-section">
          <div className="section-wrap values-inner">
            <div><p className="eyebrow light-eyebrow">WHAT GUIDES US</p><h2>Rooted in values.<br/><em>Focused on tomorrow.</em></h2></div>
            <div className="values-grid">
              <div><Sprout/><h3>Purity</h3></div>
              <div><ShieldCheck/><h3>Quality</h3></div>
              <div><Handshake/><h3>Honesty</h3></div>
              <div><Leaf/><h3>Sustainability</h3></div>
            </div>
          </div>
        </section>

        <section className="activities section-wrap">
          <div className="section-heading"><div><p className="eyebrow">REAL WORK · REAL PEOPLE</p><h2>Our work in <em>action.</em></h2></div><p>A glimpse of farming, cultivation, processing and learning activities across our initiatives.</p></div>
          <div className="activity-image"><img src="https://images.unsplash.com/photo-1499529112087-3cb3b73fe4cc?auto=format&fit=crop&w=1800&q=85" alt="Green agricultural field"/><div><span>OUR ACTIVITIES</span><h3>Ideas growing into action.</h3></div></div>
        </section>

        <section className="join-section" id="join">
          <div className="join-inner"><p className="eyebrow light-eyebrow">BE PART OF THE JOURNEY</p><h2>Grow with <em>AARUVISH.</em></h2><p>Connect with our initiatives, explore opportunities and become part of our growing community.</p><a className="button button-gold" href="#contact">Join AARUVISH <ArrowUpRight size={17}/></a></div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-main section-wrap">
          <div className="footer-brand"><a className="brand footer-logo" href="#home"><span className="brand-mark"><Sprout size={24}/></span><span>AARUVISH<span className="brand-dot">.</span><small>FROM SOIL TO POSSIBILITIES</small></span></a><p>From Soil to Skills, From Learning to Livelihoods.</p></div>
          <div><h4>Explore</h4><a href="#home">Home</a><a href="#initiatives">Initiatives</a><a href="#offerings">Offerings</a></div>
          <div><h4>Connect</h4><a href="#join">Registration</a><a href="mailto:hello@aaruvish.com">Enquiry</a><a href="mailto:hello@aaruvish.com">Contact</a></div>
          <div><h4>Location</h4><p>Kasganj, Uttar Pradesh<br/>India</p><p className="footer-small">Official contact details to be added.</p></div>
        </div>
        <div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} AARUVISH.COM. All rights reserved.</span><span>Purity · Quality · Honesty · Sustainability</span></div>
      </footer>
    </>
  )
}

export default App
