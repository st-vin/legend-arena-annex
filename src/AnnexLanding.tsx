import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Facebook,
  MessageCircle,
  Menu,
  Scissors,
  ShoppingBasket,
  Sparkles,
  Utensils,
  Waves,
  X,
} from 'lucide-react';
import { siteConfig } from './site-config';
import { galleryPhotos } from './site-media';
import './AnnexLanding.css';

const offerings = [
  {
    number: '01',
    title: 'Room to rest',
    label: 'Accommodation',
    description: 'A guest room with white bedding, a blue headboard and patterned curtains.',
    icon: BedDouble,
    image: galleryPhotos[1],
    className: 'annex-offering-stay',
  },
  {
    number: '02',
    title: 'Meet in Kisii',
    label: 'Conferences',
    description: 'Conference facilities for meetings and group gatherings at the Annex.',
    icon: CalendarDays,
    image: galleryPhotos[4],
    className: 'annex-offering-gather',
  },
  {
    number: '03',
    title: 'Dine in or out',
    label: 'Meals & choma',
    description: 'Meals, indoor dining and shaded courtyard seating, with a choma zone.',
    icon: Utensils,
    image: galleryPhotos[3],
    className: 'annex-offering-meals',
  },
  {
    number: '04',
    title: 'Pool bar & billiards',
    label: 'Pool bar',
    description: 'A pool bar for a drink; a billiards table in the lounge for a game.',
    icon: Waves,
    image: galleryPhotos[2],
    className: 'annex-offering-pool',
  },
];

const navigation = [
  { label: 'Overview', href: '#the-place' },
  { label: 'Stay & gather', href: '#offerings' },
  { label: 'Services', href: '#services' },
  { label: 'Book', href: '#booking' },
  { label: 'Photos', href: '#spaces' },
  { label: 'Contact', href: '#find-us' },
];

export default function AnnexLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="annex-page">
      <a className="annex-skip-link" href="#main-content">Skip to content</a>
      <header className="annex-header">
        <div className="annex-nav-wrap">
          <a className="annex-brand" href="#top" aria-label="Legends Arena Annex, home" onClick={closeMenu}>
            <span className="annex-brand-mark" aria-hidden="true">
              <span className="annex-mark-top">L</span>
              <span className="annex-mark-bottom">A</span>
            </span>
            <span className="annex-brand-copy">
              <strong>Legends Arena</strong>
              <span>Annex <i /> Kisii</span>
            </span>
          </a>

          <nav className="annex-desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <a className="annex-nav-cta" href={siteConfig.phoneLink}>
            Call {siteConfig.phoneDisplay} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            className="annex-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="annex-mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="annex-mobile-nav" id="annex-mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}<ArrowRight size={15} aria-hidden="true" />
              </a>
            ))}
            <a href={siteConfig.mapListingUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Get directions<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
        )}
      </header>

      <main id="main-content">
        <section className="annex-hero" id="top" aria-labelledby="annex-hero-title">
          <div className="annex-hero-inner">
            <div className="annex-hero-copy">
              <p className="annex-overline"><span /> The Legends Arena Annex <span className="annex-overline-dot">·</span> Kisii</p>
              <h1 id="annex-hero-title">Rooms, meetings<br /><em>and meals in Kisii.</em></h1>
              <p className="annex-hero-intro">
                Stay, meet, dine and unwind in Kisii, with wellness services, a barbershop and take-away at the Annex.
              </p>
              <div className="annex-hero-actions">
                <a className="annex-button annex-button-dark" href="#offerings">
                  Explore the venue <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a className="annex-text-link" href="#spaces">View venue photos <span aria-hidden="true">↗</span></a>
              </div>
              <div className="annex-hero-aside">
                <span className="annex-aside-rule" />
                <p>Call or WhatsApp<br />{siteConfig.phoneDisplay}</p>
              </div>
            </div>

            <div className="annex-hero-visual">
              <div className="annex-hero-image">
                <img src={galleryPhotos[0].src} srcSet={galleryPhotos[0].srcSet} sizes="(max-width: 700px) calc(100vw - 50px), 45vw" width={galleryPhotos[0].width} height={galleryPhotos[0].height} alt={galleryPhotos[0].alt} loading="eager" decoding="async" fetchPriority="high" />
              </div>
              <div className="annex-image-caption">
                <span className="annex-caption-index">01 / 05</span>
                <span>The compound, in Kisii</span>
              </div>
              <div className="annex-photo-stamp" aria-hidden="true">
                <span>Stay</span><i /><span>Gather</span><i /><span>Share</span>
              </div>
            </div>
          </div>
          <div className="annex-hero-foot">
            <span>Good days, made together</span>
            <a href="#the-place" aria-label="Scroll to discover the Annex"><ArrowDown size={16} /></a>
            <span>Kisii, Kenya</span>
          </div>
        </section>

        <section className="annex-introduction" id="the-place" aria-labelledby="annex-intro-title">
              <div className="annex-section-index"><span>01</span><i /> Legends Arena Annex · Kisii</div>
          <div className="annex-intro-content">
            <h2 id="annex-intro-title">Stay, meet and dine<br /><em>at the Annex.</em></h2>
            <div className="annex-intro-copy">
              <p>
                Legends Arena Annex brings guest accommodation and conference facilities together with meals, a choma zone, and a pool bar—all in Kisii.
              </p>
              <p>
                Plan a conference or family meeting, enjoy a meal, or take time for a sauna, steam bath or massage.
              </p>
              <a className="annex-underlined-link" href={siteConfig.phoneLink}>Call {siteConfig.phoneDisplay} <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="annex-intro-note" aria-hidden="true">
            <span className="annex-note-sun" />
            <span>THE<br />ANNEX</span>
            <small>KISII · KE</small>
          </div>
        </section>

        <section className="annex-offerings" id="offerings" aria-labelledby="annex-offerings-title">
          <div className="annex-content-width">
            <div className="annex-offerings-heading">
              <div>
                <div className="annex-section-index annex-index-light"><span>02</span><i /> At Legends Arena Annex</div>
                <h2 id="annex-offerings-title">Stay, meet, eat.<br /><em>In Kisii.</em></h2>
              </div>
              <p>Stay, gather and enjoy more services at Legends Arena Annex.</p>
            </div>
            <div className="annex-offerings-grid">
              {offerings.map((item) => {
                const Icon = item.icon;
                return (
                  <article className={`annex-offering ${item.className}`} key={item.number}>
                    <div className="annex-offering-image">
                      <img src={item.image.src} srcSet={item.image.srcSet} sizes="(max-width: 900px) 45vw, 280px" width={item.image.width} height={item.image.height} alt={item.image.alt} loading="lazy" decoding="async" />
                      <span className="annex-offering-number">{item.number}</span>
                    </div>
                    <div className="annex-offering-copy">
                      <div className="annex-offering-label"><Icon size={15} aria-hidden="true" /> {item.label}</div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="annex-services" id="services">
              <div className="annex-services-heading">
                <div className="annex-section-index annex-index-light"><span>05</span><i /> More ways to enjoy the Annex</div>
                <h2>Make more of<br /><em>your day here.</em></h2>
              </div>
              <div className="annex-services-grid">
                <article className="annex-offering annex-service-card">
                  <div className="annex-offering-image"><img src={`${import.meta.env.BASE_URL}images/herbal-sauna.webp`} width={206} height={206} alt="Wood-paneled sauna with a heated stone stove" loading="lazy" decoding="async" /><span className="annex-offering-number">05</span></div>
                  <div className="annex-offering-copy"><div className="annex-offering-label"><Sparkles size={15} aria-hidden="true" /> Wellness</div><h3>Sauna, steam & massage</h3><p>Herbal sauna, steam bath and massage parlour.</p></div>
                </article>
                <article className="annex-offering annex-service-card">
                  <div className="annex-offering-image"><img src={`${import.meta.env.BASE_URL}images/executive-barber.webp`} width={206} height={206} alt="Executive barbershop stations with chairs, mirrors and barber tools" loading="lazy" decoding="async" /><span className="annex-offering-number">06</span></div>
                  <div className="annex-offering-copy"><div className="annex-offering-label"><Scissors size={15} aria-hidden="true" /> Grooming</div><h3>Executive barbershop</h3><p>Barber services at the Annex.</p></div>
                </article>
                <article className="annex-offering annex-service-card">
                  <div className="annex-offering-image annex-service-icon-panel"><ShoppingBasket size={54} aria-hidden="true" /><span className="annex-offering-number">07</span></div>
                  <div className="annex-offering-copy"><div className="annex-offering-label"><ShoppingBasket size={15} aria-hidden="true" /> Prime Cuts</div><h3>Prime Cuts butchery</h3><p>Visit Prime Cuts for fresh cuts.</p></div>
                </article>
                <article className="annex-offering annex-service-card">
                  <div className="annex-offering-image annex-service-icon-panel"><Utensils size={54} aria-hidden="true" /><span className="annex-offering-number">08</span></div>
                  <div className="annex-offering-copy"><div className="annex-offering-label"><Utensils size={15} aria-hidden="true" /> Dining</div><h3>Take-away</h3><p>Order your favourites to enjoy on the go.</p></div>
                </article>
                <article className="annex-offering annex-service-card">
                  <div className="annex-offering-image annex-service-icon-panel"><CalendarDays size={54} aria-hidden="true" /><span className="annex-offering-number">09</span></div>
                  <div className="annex-offering-copy"><div className="annex-offering-label"><CalendarDays size={15} aria-hidden="true" /> Gather</div><h3>Conferencing & family meetings</h3><p>Bring your team or family together in Kisii.</p></div>
                </article>
              </div>
              <a className="annex-button annex-button-light" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true" /> Ask about services on WhatsApp</a>
            </div>
          </div>
        </section>

        <section className="annex-booking" id="booking" aria-labelledby="annex-booking-title">
          <div className="annex-content-width annex-booking-inner">
            <div>
              <div className="annex-section-index"><span>06</span><i /> Booking & enquiries</div>
              <h2 id="annex-booking-title">Plan your visit<br /><em>with us.</em></h2>
              <p>Message Legends Arena Annex on WhatsApp to ask about rooms, conferencing, family meetings or any of our services.</p>
            </div>
            <div className="annex-booking-actions">
              <a className="annex-button annex-button-dark" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true" /> Start a WhatsApp booking</a>
              <a href={siteConfig.phoneLink}>Or call {siteConfig.phoneDisplay}</a>
            </div>
          </div>
        </section>

        <section className="annex-gallery" id="spaces" aria-labelledby="annex-gallery-title">
          <div className="annex-content-width">
            <div className="annex-gallery-heading">
              <div>
              <div className="annex-section-index"><span>03</span><i /> Venue photos</div>
                <h2 id="annex-gallery-title">Inside Legends<br /><em>Arena Annex.</em></h2>
              </div>
              <p>See the guest room, restaurant seating and shaded courtyard.</p>
            </div>
            <div className="annex-gallery-layout">
              <figure className="annex-gallery-main">
                <img src={galleryPhotos[4].src} srcSet={galleryPhotos[4].srcSet} sizes="(max-width: 700px) 100vw, 65vw" width={galleryPhotos[4].width} height={galleryPhotos[4].height} alt={galleryPhotos[4].alt} loading="lazy" decoding="async" />
                <figcaption><span>05 / 05</span> Restaurant seating</figcaption>
              </figure>
              <div className="annex-gallery-side">
                <figure className="annex-gallery-small">
                  <img src={galleryPhotos[0].src} srcSet={galleryPhotos[0].srcSet} sizes="(max-width: 700px) 45vw, 40vw" width={galleryPhotos[0].width} height={galleryPhotos[0].height} alt={galleryPhotos[0].alt} loading="lazy" decoding="async" />
                  <figcaption><span>01 / 05</span> The compound</figcaption>
                </figure>
                <figure className="annex-gallery-small annex-gallery-pool">
                  <img src={galleryPhotos[3].src} srcSet={galleryPhotos[3].srcSet} sizes="(max-width: 700px) 45vw, 40vw" width={galleryPhotos[3].width} height={galleryPhotos[3].height} alt={galleryPhotos[3].alt} loading="lazy" decoding="async" />
                  <figcaption><span>04 / 05</span> Dining room</figcaption>
                </figure>
              </div>
            </div>
            <div className="annex-gallery-footer">
              <span>Guest room · dining · courtyard</span>
              <a href="#find-us">Get directions <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="annex-place-section" id="find-us" aria-labelledby="annex-place-title">
          <div className="annex-place-photo">
            <img src={galleryPhotos[3].src} srcSet={galleryPhotos[3].srcSet} sizes="(max-width: 700px) 100vw, 50vw" width={galleryPhotos[3].width} height={galleryPhotos[3].height} alt={galleryPhotos[3].alt} loading="lazy" decoding="async" />
            <span>Outside, when the weather calls</span>
          </div>
          <div className="annex-place-copy">
            <div className="annex-section-index"><span>04</span><i /> Kisii, Kenya</div>
            <h2 id="annex-place-title">Find Legends Arena<br /><em>Annex in Kisii.</em></h2>
            <p>Open the Google Maps listing for directions to Legends Arena Annex in Kisii.</p>
            <a className="annex-contact-phone" href={siteConfig.phoneLink}>Call us: {siteConfig.phoneDisplay}</a>
            <a className="annex-button annex-button-red" href={siteConfig.mapListingUrl} target="_blank" rel="noreferrer">
              Get directions <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="annex-underlined-link" href={siteConfig.facebookUrl} target="_blank" rel="noreferrer"><Facebook size={15} aria-hidden="true" /> Follow us on Facebook <ArrowUpRight size={14} aria-hidden="true" /></a>
            <div className="annex-place-signoff"><span /> Legends Arena Annex · Kisii, Kenya</div>
          </div>
        </section>
      </main>

      <footer className="annex-footer">
        <a className="annex-footer-brand" href="#top">
          <span className="annex-footer-mark" aria-hidden="true">LA</span>
          <span>Legends Arena Annex<small>Kisii · Kenya</small></span>
        </a>
        <div className="annex-footer-contact"><a href={siteConfig.phoneLink}>{siteConfig.phoneDisplay}</a><a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer"><Facebook size={14} aria-hidden="true" /> Facebook</a></div>
        <a className="annex-back-top" href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
      </footer>
    </div>
  );
}
