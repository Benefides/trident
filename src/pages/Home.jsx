import HeroCarousel from '../components/HeroCarousel.jsx';
import BrandMarquee from '../components/BrandMarquee.jsx';
import Reveal from '../components/Reveal.jsx';
import { Button, Eyebrow, IconChip, Parallax } from '../components/ui.jsx';
import { BrochureBand, CheckItem, CtaCard, ProductCard } from '../components/sections.jsx';
import Icon from '../components/Icon.jsx';
import { Link } from 'react-router-dom';
import { SHOWCASE } from '../data/catalog.js';
import { IMPORTED_BRAND_COUNT } from '../data/brands.js';
import { getProduct } from '../lib/catalog.js';
import usePageTitle from '../hooks/usePageTitle.js';

// Double Horse first, then the other partner brands and one frozen favourite.
const FEATURED = [
  'dh-palakkadan-matta-rice', 'dh-fish-masala', 'dh-cut-mango-pickle', 'dh-appam-idiyappam-pathiri-podi',
  'br-banana-chips-salted', 'ka-murivenna', 'malabar-porotta',
].map(getProduct).filter(Boolean);

const VALUES = [
  { icon: 'star', color: 'red', title: 'Direct Import', text: 'Imported directly from major brands like Double Horse — no middlemen between the maker and your shelf.' },
  { icon: 'truck', color: 'green', title: 'Frozen First', text: 'Frozen seafood, vegetables and ready-to-eat foods, with pantry staples in the same shipment.' },
  { icon: 'shield', color: 'blue', title: 'Partner-First Service', text: 'Dependable supply, clear communication and dedicated support for every account.' },
];

// TODO: placeholder figures — replace with the client's real numbers.
const STATS = [
  { num: String(IMPORTED_BRAND_COUNT), label: 'Partner brands', bar: 'var(--red)' },
  { num: '250+', label: 'Products in range', bar: 'var(--green)' },
  { num: '150+', label: 'Retail customers', bar: 'var(--sky)' },
  { num: '40+', label: 'Containers per year', bar: 'var(--white)' },
];

export default function Home() {
  usePageTitle('');
  return (
    <>
      <HeroCarousel />

      {/* Value points overlapping the hero */}
      <div className="container">
        <section className="values" aria-label="Why Trident Exim">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 120}>
              <div className="value-card para para--soft lift">
                <div className="value-card__body">
                  <IconChip name={v.icon} color={v.color} />
                  <div className="stack" style={{ gap: 6 }}>
                    <h3 className="h-card">{v.title}</h3>
                    <p className="small-muted" style={{ fontSize: 16, lineHeight: 1.55 }}>{v.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </section>
      </div>

      {/* About summary */}
      <section className="section" aria-labelledby="about-h">
        <div className="container grid-2">
          <Reveal dir="left">
            <div className="collage">
              <img className="collage__a clip-para" src={SHOWCASE.appamPodi} alt="Double Horse Appam Idiyappam Pathiri Podi, roasted rice flour" loading="lazy" />
              <img className="collage__b clip-para" src={SHOWCASE.fishMasala} alt="Double Horse Fish Masala" loading="lazy" />
              <div className="collage__badge para">
                <div>
                  <span className="collage__num">{IMPORTED_BRAND_COUNT}</span>
                  <span className="collage__label">Partner<br />brands</span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal dir="right" className="stack">
            <Eyebrow color="red">About Trident Exim</Eyebrow>
            <h2 id="about-h" className="h-section">Frozen foods and trusted brands, imported direct</h2>
            <p className="body-muted">
              Based in Mount Prospect, Illinois, Trident Exim LLC is a direct importer of major Indian food brands such as
              Double Horse, Brahmins and Kalan Ayurveda, specialising in frozen foods — seafood, vegetables and ready-to-eat
              favourites. We work closely
              with manufacturers and retailers to keep popular products in stock and introduce new ones to the market.
            </p>
            <ul className="plain checklist">
              <CheckItem>Double Horse rice, flours &amp; masalas</CheckItem>
              <CheckItem>South Indian pickles &amp; payasam mixes</CheckItem>
              <CheckItem>Brahmins snacks &amp; Kalan Ayurveda</CheckItem>
              <CheckItem>Frozen seafood, vegetables &amp; more</CheckItem>
            </ul>
            <Button to="/about" variant="dark" icon="arrowRight" style={{ marginTop: 10 }}>Read More</Button>
          </Reveal>
        </div>
      </section>

      <BrochureBand
        image={SHOWCASE.wallAlt}
        title="Frozen and dry. One supplier."
        text="Double Horse, Brahmins, Kalan Ayurveda and our frozen range, with every pack size, in one brochure."
      />

      {/* Featured products */}
      <section className="section" aria-labelledby="offer-h" style={{ paddingTop: 96 }}>
        <div className="container stack" style={{ gap: 44, alignItems: 'stretch' }}>
          <Reveal className="row-between">
            <div className="stack" style={{ gap: 14 }}>
              <Eyebrow color="green">What We Offer</Eyebrow>
              <h2 id="offer-h" className="h-section">Featured Products</h2>
            </div>
            <Button to="/products" variant="outline" icon="arrowRight" size="sm">View All</Button>
          </Reveal>
          <div className="card-grid">
            {FEATURED.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
            <Reveal delay={270}>
              <Link to="/products" className="promo-card lift">
                <span className="promo-card__title">See the full catalogue</span>
                <span className="promo-card__foot">
                  Double Horse, Brahmins, Kalan Ayurveda and more: 90+ products across every aisle.
                  <span className="promo-card__arrow para" aria-hidden="true"><Icon name="arrowRight" size={20} strokeWidth={2.6} /></span>
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats on a parallax background */}
      <section className="stats has-parallax" aria-label="Trident Exim in numbers">
        <Parallax image={SHOWCASE.wall} tint="ink" />
        <div className="container stats__grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 110}>
              <div className="stat para para--mid lift">
                <div>
                  <span className="stat__bar" style={{ background: s.bar }} aria-hidden="true" />
                  <span className="stat__num">{s.num}</span>
                  <span className="stat__label">{s.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Non-stop brand carousel */}
      <section className="section section--paper" aria-labelledby="brands-h" style={{ paddingBottom: 96 }}>
        <Reveal className="container stack center" style={{ gap: 14, marginBottom: 40 }}>
          <Eyebrow color="blue">Vendor Partners</Eyebrow>
          <h2 id="brands-h" className="h-section">Brands We Carry</h2>
        </Reveal>
        <div className="stack" style={{ gap: 8, alignItems: 'stretch' }}>
          <BrandMarquee />
          <BrandMarquee reverse duration={52} />
        </div>
        <div className="stack center" style={{ marginTop: 40 }}>
          <Button to="/vendor-partners" variant="outline" size="sm">View All Partners</Button>
        </div>
      </section>

      <CtaCard
        title="Ready to stock Double Horse and more?"
        text="Open a trade account for Double Horse, Brahmins, Kalan Ayurveda and our full frozen range, with pricing and a delivery schedule."
      />
    </>
  );
}
