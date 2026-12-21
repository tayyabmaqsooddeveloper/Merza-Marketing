import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowDown, Menu, X, Sparkles, Check, Globe2, MapPin, Phone, MessageCircle, ChevronLeft, ChevronRight, Star, Plus, Minus, Lightbulb, HeartHandshake, Zap, Headphones, Target, ShieldCheck } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { services, projects, reviews, whatsapp } from '@/components/agency-content';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { category?: string } => typeof search['category'] === 'string' ? { category: search['category'] } : {},
  head: () => ({ meta: [
    { title: 'Mirza Marketing Agency — Creativity Meets Digital Growth' },
    { name: 'description', content: 'Creative websites, strategic marketing, and digital growth. Meet Mirza Marketing Agency, Khanewal, Pakistan.' },
    { property: 'og:title', content: 'Mirza Marketing Agency — Creativity Meets Digital Growth' },
    { property: 'og:description', content: 'A creative digital partner for ambitious businesses. Explore our services and sample work.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AgencyPage,
});

const navigation = [
  ['Home', 'home'],
  ['About Us', 'about'],
  ['Services', 'services'],
  ['Portfolio', 'portfolio'],
  ['Testimonials', 'testimonials'],
  ['Contact', 'contact'],
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand ${footer ? 'footer-brand' : ''}`} href="#home" aria-label="Mirza Marketing Agency home">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="38" height="38">
          <rect width="64" height="64" rx="16" fill="#121518"/>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="2.5"/>
          <path d="M11 43V19h6.8l7.4 12.6L32.6 19h6.8v24h-6.2V30.4L26.5 41h-2.6l-6.7-10.6V43z" fill="#f4f6f4"/>
          <path d="M38 19h9.5c5.8 0 9.5 3.2 9.5 8 0 3.4-1.8 5.9-4.9 7l5.7 9h-7.1l-4.9-8H44v8h-6zm6 5.2v6h3.2c2.2 0 3.5-1.1 3.5-3s-1.3-3-3.5-3z" fill="#3b82f6"/>
          <rect x="11" y="48" width="42" height="3" rx="1.5" fill="#3b82f6"/>
        </svg>
      </span>
      <span className="brand-name">MIRZA<span>MARKETING AGENCY</span></span>
    </a>
  );
}

function Eyebrow({ children, pill = false }: { children: React.ReactNode; pill?: boolean }) {
  return <div className={`eyebrow ${pill ? 'eyebrow-pill' : ''}`}><span />{children}</div>;
}

function ProjectArt({ type, brand }: { type: string; brand: string }) {
  return (
    <div className={`project-art art-${type}`} aria-hidden="true">
      <div className="mock-browser">
        <div className="mock-nav"><b>{brand}<span>®</span></b><span>Our story &nbsp; Work &nbsp; Get in touch ↗</span></div>
        {type === 'forma' ? (
          <>
            <div className="architecture"><i /><i /><i /></div>
            <div className="mock-head">Spaces for<br />a life well lived.</div>
            <span className="mock-foot">Architecture. With intention. ↗</span>
          </>
        ) : type === 'aura' ? (
          <>
            <div className="aura-word">aura.</div>
            <div className="bottle bottle-one"><span>aura.<small>DAILY ESSENTIALS</small></span></div>
            <div className="bottle bottle-two"><span>aura.<small>BODY & SOUL</small></span></div>
            <div className="aura-tag">GOOD FOR YOU.<br />GOOD FOR YOUR WORLD.</div>
          </>
        ) : (
          <>
            <div className="dashboard-label">Your growth, at a glance.</div>
            <div className="dashboard-stats">
              <div>Reach<strong>24.8k <small>↗ 18%</small></strong></div>
              <div>Engagement<strong>8.6% <small>↗ 12%</small></strong></div>
            </div>
            <div className="chart">{[28, 43, 35, 61, 52, 76, 66, 88, 80, 100, 92, 115].map((h, i) => <i key={i} style={{ height: h }} />)}</div>
            <div className="chart-bottom">MON &nbsp;&nbsp;&nbsp; TUE &nbsp;&nbsp;&nbsp; WED &nbsp;&nbsp;&nbsp; THU &nbsp;&nbsp;&nbsp; FRI</div>
          </>
        )}
      </div>
    </div>
  );
}

function AgencyPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [allServices, setAllServices] = useState(false);
  const [review, setReview] = useState(0);
  const [project, setProject] = useState<(typeof projects)[number] | null>(null);
  const [formNotice, setFormNotice] = useState(false);
  const { category = 'All Work' } = Route.useSearch();
  const navigate = Route.useNavigate();
  useEffect(() => setHydrated(true), []);
  const filteredProjects = category === 'All Work' ? projects.slice(0, 3) : projects.filter(p => p.category === category);
  const currentReview = reviews[review] ?? reviews[0]!;

  return (
    <div className="agency-site" id="home">
      <header className="site-header">
        <div className="container header-wrap">
          <div className="header-pill">
            <Brand />
            <nav className="desktop-nav" aria-label="Main navigation">
              {navigation.map(([name, id]) => (
                <a key={id} href={`#${id}`} className={id === 'home' ? 'active' : ''}>{name}</a>
              ))}
            </nav>
            <a className="button button-primary header-cta" href={whatsapp} target="_blank" rel="noreferrer">
              Let's Talk <ArrowUpRight size={15} />
            </a>
            <button
              className="mobile-toggle"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          {menuOpen && (
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navigation.map(([name, id]) => (
                <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                  {name}<ArrowUpRight size={16} />
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <Eyebrow pill>CREATIVE MINDS. MEANINGFUL IMPACT.</Eyebrow>
            <h1>
              WE BUILD DIGITAL<br />
              EXPERIENCES THAT<br />
              <span className="lime-text">GROW BUSINESSES.</span>
            </h1>
            <p>
              We turn bold ideas into powerful digital experiences.<br className="desktop-break" />
              Creative design, strategic marketing, and technology<br className="desktop-break" />
              that moves your business forward.
            </p>
            <div className="hero-buttons">
              <a href="#portfolio" className="button button-primary">Explore Our Work <ArrowRight size={16} /></a>
              <a href="#contact" className="button button-outline">Let's Work Together <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-proof">
              <span className="proof-icon"><Globe2 size={16} /></span>
              <span>Based in Pakistan. <b>Built for the world.</b></span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit-frame orbit-frame-1" aria-hidden="true"><i className="orbit-dot" /></div>
            <div className="orbit-frame orbit-frame-2" aria-hidden="true"><i className="orbit-dot" /></div>
            <div className="visual-badge visual-badge-top-left">
              <span>&lt;/&gt;</span> STRATEGY × DESIGN × GROWTH
            </div>
            <div className="visual-badge visual-badge-top-right">
              <Sparkles size={12} /> 30.3016° N · 71.9321° E
            </div>

            <div className="hero-card">
              <img src="/images/mirza-ramzan.jpg" alt="Mirza Ramzan — Founder of Mirza Marketing Agency" fetchPriority="high" />
              <div className="floating-note">
                <span className="floating-icon"><TrendingIcon /></span>
                <div>
                  Ideas into impact.
                  <small>That's the Mirza way.</small>
                </div>
                <ArrowUpRight size={16} />
              </div>
            </div>

            <div className="visual-caption-card">
              <span className="caption-dot" />
              <div>
                <b>A DIFFERENT PERSPECTIVE.</b>
                <small>ENDLESS POSSIBILITIES.</small>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <a href="#about"><span className="scroll-circle"><ArrowDown size={15} /></span>Scroll to explore</a>
            <span>YOUR NEXT CHAPTER STARTS HERE <Sparkles size={14} /></span>
          </div>
        </section>

        <div className="expertise-strip" aria-label="Our core expertise">
          <div className="marquee-track">
            {[0, 1].map(loop => (
              <div className="marquee-group" key={loop} aria-hidden={loop === 1}>
                {services.slice(0, 8).map(s => (
                  <div className="strip-pill" key={`${loop}-${s.title}`}>
                    <span className="strip-pill-icon"><s.icon size={18} strokeWidth={1.8} /></span>
                    <div>
                      <b>{s.title}</b>
                      <small>{s.description.split('.')[0]}</small>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="section container about-section" id="about">
          <div>
            <Eyebrow>THE PEOPLE BEHIND THE POSSIBILITIES</Eyebrow>
            <h2>Not just an agency.<br />Your <span className="lime-text">growth partner.</span></h2>
          </div>
          <div className="about-copy">
            <p>We are Mirza Marketing Agency. A team of creative thinkers, digital builders, and strategic minds helping ambitious businesses find their place in the digital world.</p>
            <p>We combine creativity, technology, and purpose to create work that looks exceptional—and makes a difference.</p>
            <a className="text-link" href="#founder">Get to know us <ArrowUpRight size={18} /></a>
          </div>
          <div className="about-principles">
            <div><span>01 / OUR MINDSET</span><h3>Think beyond<br />the ordinary.</h3></div>
            <div><span>02 / OUR APPROACH</span><h3>Creative by nature.<br />Strategic by design.</h3></div>
            <div><span>03 / OUR PROMISE</span><h3>Your vision.<br />Our commitment.</h3></div>
            <div className="location-tile"><Globe2 size={30} /><span>KHANEWAL, PAKISTAN<br /><b>Local roots. Global ambition.</b></span></div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <Eyebrow>WHAT WE BRING TO THE TABLE</Eyebrow>
                <h2>Our expertise.<br /><span className="dim-text">Your competitive edge.</span></h2>
              </div>
              <p>Everything your brand needs to stand out,<br />connect, and grow. All under one roof.</p>
            </div>
            <div className="services-grid">
              {services.slice(0, allServices ? services.length : 6).map((s, i) => (
                <article className="service-card" key={s.title}>
                  <div className="service-top">
                    <s.icon size={26} strokeWidth={1.5} />
                    <span>{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <a href="#contact">Learn More <ArrowUpRight size={16} /></a>
                </article>
              ))}
            </div>
            <button className="button button-outline center-button" onClick={() => setAllServices(!allServices)}>
              {allServices ? 'Show Fewer Services' : 'Explore All 13 Services'}
              {allServices ? <Minus size={16} /> : <Plus size={16} />}
            </button>
          </div>
        </section>

        <section className="section container" id="portfolio">
          <div className="section-heading">
            <div>
              <Eyebrow>IDEAS BROUGHT TO LIFE</Eyebrow>
              <h2>Selected <span className="lime-text">work.</span></h2>
            </div>
            <p>A little creativity. A lot of intention.<br />Explore what we can create together.</p>
          </div>
          <div className="portfolio-filter" aria-label="Portfolio categories">
            {['All Work', 'Website Development', 'Digital Marketing', 'Graphic Design', 'SEO Projects', 'Social Media Campaigns', 'YouTube Automation'].map(c => (
              <button
                key={c}
                aria-pressed={category === c}
                className={category === c ? 'selected' : ''}
                onClick={() => navigate({ to: '/', search: c === 'All Work' ? {} : { category: c }, resetScroll: false })}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="portfolio-grid">
            {filteredProjects.map(p => (
              <article className="project-card" key={p.brand}>
                <button className="project-preview" onClick={() => setProject(p)} aria-label={`View ${p.brand} sample project`}>
                  <ProjectArt type={p.type} brand={p.brand} />
                  <span className="demo-badge">CONCEPT PROJECT</span>
                  <span className="project-open"><ArrowUpRight size={22} /></span>
                </button>
                <div className="project-info">
                  <div>
                    <span>{p.category}</span>
                    <h3>{p.name}</h3>
                  </div>
                  <button aria-label={`View Project: ${p.brand}`} onClick={() => setProject(p)}><ArrowUpRight size={22} /></button>
                </div>
              </article>
            ))}
          </div>
          <p className="demo-note">A showcase of demo concepts. Original client projects will be added soon.</p>
        </section>

        <section className="founder-section" id="founder">
          <div className="container founder-inner">
            <div className="founder-art">
              <img src="/images/mirza-ramzan.jpg" alt="Mirza Ramzan — Founder of Mirza Marketing Agency" />
              <span className="founder-art-note">VISION. PURPOSE. POSSIBILITIES.</span>
              <div className="founder-sign">Mirza Ramzan</div>
            </div>
            <div className="founder-copy">
              <Eyebrow>MEET OUR FOUNDER</Eyebrow>
              <h2>Driven by passion.<br /><span className="dim-text">Focused on your future.</span></h2>
              <p>“I believe every business deserves a powerful digital presence. Our purpose is simple: bring your vision to life with creativity, care, and a clear direction for growth.”</p>
              <div className="founder-name">Mirza Ramzan<span>Founder — Mirza Marketing Agency</span></div>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="text-link">Let's start a conversation <ArrowUpRight size={18} /></a>
            </div>
          </div>
        </section>

        <section className="testimonial-section" id="testimonials">
          <div className="container testimonial-inner">
            <div>
              <Eyebrow>GOOD WORDS. GREAT CONNECTIONS.</Eyebrow>
              <h2>Relationships<br />that <span className="lime-text">matter.</span></h2>
              <p className="demo-note">Sample testimonials · For design demonstration only</p>
              <div className="review-controls">
                <button aria-label="Previous testimonial" onClick={() => setReview((review + reviews.length - 1) % reviews.length)}><ChevronLeft size={20} /></button>
                <button aria-label="Next testimonial" onClick={() => setReview((review + 1) % reviews.length)}><ChevronRight size={20} /></button>
                <span>0{review + 1} <span>/ 03</span></span>
              </div>
            </div>
            <div className="review-content" aria-live="polite">
              <div className="stars">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}</div>
              <blockquote>{currentReview.text}</blockquote>
              <div className="review-person">
                <div className="review-avatar">{currentReview.initials}</div>
                <div><b>{currentReview.name}</b><span>{currentReview.business}</span></div>
                <span className="quote-mark">”</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section container why-section">
          <div>
            <Eyebrow>THE MIRZA DIFFERENCE</Eyebrow>
            <h2>Great work starts<br />with the <span className="dim-text">right partner.</span></h2>
            <p>We're here for the long game. Your goals guide<br />our thinking, and your growth drives our work.</p>
            <a href="#contact" className="text-link">Build with us <ArrowUpRight size={18} /></a>
          </div>
          <div className="why-grid">
            {[[Lightbulb, 'Creative & Innovative'], [ShieldCheck, 'Professional Expertise'], [HeartHandshake, 'Client-Focused Approach'], [Target, 'Result-Oriented Strategies'], [Zap, 'Modern Technologies'], [Headphones, 'Dedicated Support']].map(([Icon, title]) => {
              const I = Icon as typeof Lightbulb;
              return <div key={String(title)}><I size={24} strokeWidth={1.5} /><h3>{String(title)}</h3></div>;
            })}
          </div>
        </section>

        <section className="section container process-section">
          <Eyebrow>FROM THE FIRST HELLO TO WHAT'S NEXT</Eyebrow>
          <h2>A clear process.<span className="lime-text"> A better outcome.</span></h2>
          <div className="process-grid">
            {[['Discovery & Research', 'We listen, explore your goals, and understand your audience.'], ['Strategy & Planning', 'We connect the dots and build a purposeful roadmap.'], ['Design & Development', 'We bring your vision to life with creativity and precision.'], ['Launch & Growth', 'We help you launch with confidence and keep moving forward.']].map(([title, text], i) => (
              <article key={title}>
                <span className="process-number">0{i + 1}<ArrowRight size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div>
              <Eyebrow>YOUR NEXT BIG IDEA STARTS WITH A HELLO</Eyebrow>
              <h2>Let's build<br />something <span>great.</span><ArrowUpRight className="contact-arrow" /></h2>
              <p>Have a project in mind? A question? A bold idea?<br />We'd love to hear it.</p>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="contact-detail"><Phone size={18} />+92 308 7761751<ArrowUpRight size={15} /></a>
              <div className="contact-detail"><MapPin size={18} />Khanewal, Pakistan</div>
            </div>
            <form className="contact-form" onSubmit={e => { e.preventDefault(); setFormNotice(true); }}>
              <div className="form-row">
                <label>Full Name<input required placeholder="Your name" name="name" /></label>
                <label>Email Address<input required type="email" placeholder="you@company.com" name="email" /></label>
              </div>
              <div className="form-row">
                <label>Phone Number<input type="tel" placeholder="Your phone number" name="phone" /></label>
                <label>Service Required
                  <Select>
                    <SelectTrigger aria-label="Service Required"><SelectValue placeholder="Select a service" /></SelectTrigger>
                    <SelectContent>{services.map(s => <SelectItem key={s.title} value={s.title}>{s.title}</SelectItem>)}</SelectContent>
                  </Select>
                </label>
              </div>
              <label>Project Details<textarea required name="details" placeholder="Tell us a little about your project…" rows={3} /></label>
              <button type="submit" className="button button-primary">Send Message <ArrowUpRight size={17} /></button>
              <p className="form-disclaimer">UI preview only. Messages are not sent or saved.</p>
              {formNotice && <p className="form-notice" role="status"><Check size={16} />This is a design preview. Please use WhatsApp to contact us.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="container site-footer">
        <div className="footer-top">
          <div><Brand footer /><p>Creative thinking. Digital possibilities.<br />A better future for your brand.</p></div>
          <div><h4>EXPLORE</h4><a href="#about">About Us</a><a href="#services">Our Services</a><a href="#portfolio">Our Work</a></div>
          <div><h4>WHAT WE DO</h4><a href="#services">Web Development</a><a href="#services">Digital Marketing</a><a href="#services">Creative Design</a></div>
          <div><h4>LET'S CONNECT</h4><a href={whatsapp} target="_blank" rel="noreferrer">+92 308 7761751 <ArrowUpRight size={14} /></a><span>Khanewal, Pakistan</span><a href={whatsapp} target="_blank" rel="noreferrer" className="footer-social"><MessageCircle size={16} /> WhatsApp</a></div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Mirza Marketing Agency. All rights reserved.</span>
          <a href="https://digitaladvertisers.com.pk/" target="_blank" rel="noreferrer" className="dev-credit">
            Developed by <b>Digital Advertisers</b> <ArrowUpRight size={13} />
          </a>
          <a href="#home" aria-label="Back to top"><ArrowUpRight size={18} /></a>
        </div>
      </footer>

      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={24} /></a>
      {hydrated && <span className="client-ready" data-testid="client-ready" aria-hidden="true" />}

      <Dialog open={!!project} onOpenChange={open => { if (!open) setProject(null); }}>
        <DialogContent className="project-dialog">
          {project && (
            <>
              <DialogTitle>{project.brand} — {project.name}</DialogTitle>
              <ProjectArt type={project.type} brand={project.brand} />
              <DialogDescription>{project.description}</DialogDescription>
              <p className="demo-note">Demo concept only. This is not a completed client project.</p>
              <a href="#contact" className="button button-primary" onClick={() => setProject(null)}>Create something like this <ArrowUpRight size={16} /></a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function TrendingIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m3 17 6-6 4 4 8-10M14 5h7v7" /></svg>;
}
