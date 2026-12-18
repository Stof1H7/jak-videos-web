import LightRays from './components/LightRays'
import StaggeredMenu, { type StaggeredMenuItem, type StaggeredMenuSocialItem } from './components/StaggeredMenu'
import TrueFocus from './components/TrueFocus'
import SideRays from './components/SideRays'
import TextLoop from './components/TextLoop'

const menuItems: StaggeredMenuItem[] = [
  { label: 'Domů', ariaLabel: 'Domů', link: '#home' },
  { label: 'O nás', ariaLabel: 'O nás', link: '#about' },
  { label: 'Služby', ariaLabel: 'Služby', link: '#services' },
  { label: 'Ukázky', ariaLabel: 'Ukázky', link: '#showreel' },
  { label: 'Proces', ariaLabel: 'Jak to funguje', link: '#process' },
  { label: 'FAQ', ariaLabel: 'FAQ', link: '#faq' },
  { label: 'Kontakt', ariaLabel: 'Kontakt', link: '#contact' },
]

const socialItems: StaggeredMenuSocialItem[] = [
  { label: 'Instagram', link: 'https://www.instagram.com/jak.videos/' },
  { label: 'YouTube', link: 'https://www.youtube.com/@JAKvideos-h9r' },
]

function HomeHero() {
  return (
    <section className="home-hero" id="home" aria-label="Úvod">
      <div className="home-hero-media" aria-hidden="true">
        <img src="/media/Banner_bcg.png" alt="" className="home-hero-banner" />
        <div className="home-hero-overlay" />
      </div>

      <div className="home-hero-content">
        <img src="/media/JAK_videos_logo.svg" alt="JAK Videos" className="home-hero-logo" />

        <p className="home-hero-motto">
          <span>Nechte vzpomínky </span>
          <span className="motto-accent">ožít.</span>
        </p>

        <p className="home-hero-lead">
          Zachytíme energii vašich nejdůležitějších okamžiků.
          <br />
          Autenticky, v prvotřídní kvalitě a s nezaměnitelnou atmosférou.
        </p>
      </div>

      <div className="home-hero-rays" aria-hidden="true">
        <LightRays
          raysOrigin="top-center"
          raysColors={['#f8b008', '#ef7c15', '#e23731']}
          raysSpeed={0.6}
          lightSpread={0.72}
          rayLength={1.5}
          rayDensity={1.0}
          glow={0.55}
          haze={0.26}
          atmosphere={0.65}
          intensity={0.9}
          fadeDistance={1.2}
          saturation={1.0}
          followMouse={true}
          mouseInfluence={0.12}
          cursorShadow={true}
          noiseAmount={0.04}
          distortion={0.06}
        />
      </div>

      <a className="hero-scroll" href="#about" aria-label="Přejít na další sekci">
        <span className="hero-scroll-line" aria-hidden="true" />
        <span className="hero-scroll-text">Scroll</span>
      </a>
    </section>
  )
}

const aboutLoopIcons = [
  <g fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </g>,
  <g fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
  </g>,
  <g fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" />
    <path d="M1 14h6M9 8h6M17 16h6" />
  </g>,
  <g fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
  </g>,
]

function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="about-rays" aria-hidden="true">
        <SideRays
          origin="top-right"
          rayColor1="#f8b008"
          rayColor2="#e23731"
          blend={0.45}
          speed={1.6}
          intensity={1.9}
          spread={2.2}
          density={5}
          sharpness={0.45}
          glow={1.1}
          followMouse
        />
      </div>

      <div className="container">
        <header className="section-head">
          <span className="section-label">O nás</span>
          <h2 className="section-title" id="about-title" aria-label="Dva lidé. Jeden pohled">
            <TrueFocus
              className="about-focus"
              parts={[
                <>Dva lidé.</>,
                <>
                  Jeden <span className="section-accent">pohled</span>
                </>,
              ]}
              focusStyle="brackets"
              borderColor="#f8b008"
              glowColor="rgba(248, 176, 8, 0.35)"
              cornerSize={18}
              borderWidth={2}
              blurAmount={3}
              focusScale={1}
              animationDuration={1.2}
              pauseBetweenAnimations={5.8}
              unfocusedOpacity={0.85}
            />
          </h2>
        </header>

        <div className="about-copy">
          <p className="about-lead">
            V <strong>JAK videos</strong> věříme, že ty nejlepší momenty se dějí neplánovaně. Naším úkolem je být u
            nich.
          </p>
          <p>
            Jsme dvoučlenný tým, který spojuje společný pohled na estetiku a dynamiku videa. Práce v páru nám
            umožňuje pokrýt každou událost komplexně — zatímco jedna kamera sleduje hlavní dění, druhá má prostor pro
            detaily a emoce, které tvoří celkovou atmosféru.
          </p>
          <p>
            Zakládáme si na moderním vizuálním pojetí a kreativním střihu. Nejde nám jen o to akci natočit, ale
            přenést její energii do videa tak, aby vás i po letech bavilo se na něj dívat.
          </p>
        </div>

      </div>

      <div className="about-loop">
        <TextLoop
          className="about-textloop"
          items={['Vysoká kvalita', 'Dynamický střih', 'Color grading', 'Dvě kamery']}
          separator=""
          separatorIcons={aboutLoopIcons}
          iconSize={28}
          shape="wave"
          curviness={45}
          speed={55}
          fontSize={44}
          fontWeight={800}
          letterSpacing={1.5}
          uppercase={false}
          color="#ffffff"
          ribbon
          ribbonGradient={['#f8b008', '#ef7c15', '#e23731', '#ef7c15', '#f8b008']}
          ribbonWidth={130}
          edgeFade={0}
          pauseOnHover
          preserveAspectRatio="xMidYMid meet"
          style={{ height: 'auto' }}
        />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/media/JAK_videos_logo.svg" alt="JAK Videos" className="footer-logo" />
          <p className="footer-tagline">Video, které má drive.</p>
        </div>

        <div className="footer-nav" aria-label="Odkazy v patičce">
          <a href="#prace">Práce</a>
          <a href="#sluzby">Služby</a>
          <a href="#proces">Proces</a>
          <a href="#kontakt">Kontakt</a>
        </div>

        <div className="footer-meta">
          <p>© {new Date().getFullYear()} JAK Videos</p>
          <p className="footer-note">Vyrobeno s chutí a trochou hluku na place.</p>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <div className="site-menu">
        <StaggeredMenu
          isFixed={true}
          position="right"
          items={menuItems}
          socialItems={socialItems}
          logoUrl="/media/JAK_videos_logo.svg"
          colors={['#0b0c10', '#171821', '#23242e']}
          accentColor="#f8b008"
          menuButtonColor="#ffffff"
          openMenuButtonColor="#ffffff"
          displayItemNumbering={false}
          displaySocials
          closeOnClickAway
        />
      </div>

      <main id="top">
        <HomeHero />
        <AboutSection />
      </main>
      <Footer />
    </>
  )
}

export default App
