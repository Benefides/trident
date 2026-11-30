import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { Button, Eyebrow, IconChip } from '../components/ui.jsx';
import { BrochureBand, PageBanner, ProductCard } from '../components/sections.jsx';
import { IMAGES } from '../data/catalog.js';
import { categoryPath, getCategories, getCategory, getProducts } from '../lib/catalog.js';
import usePageTitle from '../hooks/usePageTitle.js';

const frozen = getCategories({ storage: 'frozen' });
const ambient = getCategories({ storage: 'ambient' });
const countIn = (c) => getProducts({ category: c.slug }).length;
// Frozen categories always get a filter; dry ones only once they have products listed.
const FILTERS = [...frozen, ...ambient.filter((c) => countIn(c) > 0)];

export default function Products() {
  usePageTitle('Products');
  const [params, setParams] = useSearchParams();
  const active = getCategory(params.get('category'));
  const shown = getProducts({ category: active?.slug });
  const total = getProducts().length;
  const rangeRef = useRef(null);

  const choose = (slug) => setParams(slug ? { category: slug } : {}, { replace: true, preventScrollReset: true });
  const scrollToRange = () => requestAnimationFrame(() => rangeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));

  return (
    <>
      <PageBanner
        title="Our Products"
        crumb="Products"
        text="Frozen seafood, frozen vegetables and Kerala favourites, plus pantry staples from major brands like Double Horse."
        image={IMAGES.porotta}
        bars={['var(--green)', 'var(--sky)']}
      />

      <section className="section" aria-labelledby="frozen-h" style={{ paddingTop: 96, paddingBottom: 40 }}>
        <div className="container stack" style={{ gap: 40, alignItems: 'stretch' }}>
          <Reveal className="stack" style={{ gap: 14, maxWidth: 720 }}>
            <Eyebrow color="blue">Our Specialty</Eyebrow>
            <h2 id="frozen-h" className="h-section">Frozen range</h2>
            <p className="body-muted">Directly imported and kept frozen for grocery freezers and restaurant kitchens.</p>
          </Reveal>
          <div className="feature-grid">
            {frozen.map((c, i) => {
              const n = countIn(c);
              return (
                <Reveal key={c.slug} delay={i * 110}>
                  <Link to={categoryPath(c)} className="info-card lift category-card" onClick={scrollToRange}>
                    <IconChip name={c.icon} color={c.color} />
                    <h3>{c.name}</h3>
                    <p>{c.text}</p>
                    <span className="info-card__brands">Brands: {c.brands}</span>
                    <span className="category-card__count">{n ? `${n} products` : 'Ask for the current list'}</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section ref={rangeRef} className="section" aria-labelledby="range-h" style={{ paddingTop: 56, paddingBottom: 104, scrollMarginTop: 24 }}>
        <div className="container stack" style={{ gap: 36, alignItems: 'stretch' }}>
          <Reveal className="row-between">
            <div className="stack" style={{ gap: 14 }}>
              <Eyebrow color="red">Browse</Eyebrow>
              <h2 id="range-h" className="h-section">{active ? active.name : 'All products'}</h2>
            </div>
            <span className="small-muted" style={{ fontSize: 16 }} aria-live="polite">
              Showing {shown.length} of {total} products
            </span>
          </Reveal>

          <div className="filters" role="group" aria-label="Filter products by category">
            <button type="button" className="filter-btn" aria-pressed={!active} onClick={() => choose(null)}>
              <span>All</span>
            </button>
            {FILTERS.map((c) => (
              <button key={c.slug} type="button" className="filter-btn" aria-pressed={active?.slug === c.slug} onClick={() => choose(c.slug)}>
                <span>{c.name}</span>
              </button>
            ))}
          </div>

          {shown.length ? (
            <div className="card-grid">
              {shown.map((p, i) => (
                <div key={`${active?.slug}-${p.slug}`} className="fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                  <ProductCard product={p} detailed />
                </div>
              ))}
            </div>
          ) : (
            <div className="info-card" style={{ maxWidth: 720 }}>
              <IconChip name={active.icon} color={active.color} />
              <h3>{active.name} — list on request</h3>
              <p>We&apos;re adding this range to the site. Ask us for the current product list, pack sizes and trade prices.</p>
              <div className="btn-row">
                <Button to="/contact" icon="arrowRight" size="sm">Ask for the List</Button>
                <Button to="/become-a-customer" variant="outline" size="sm">Become a Customer</Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="more-h" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div className="container stack" style={{ gap: 44, alignItems: 'stretch' }}>
          <Reveal className="stack" style={{ gap: 14, maxWidth: 720 }}>
            <Eyebrow color="green">From Our Brand Partners</Eyebrow>
            <h2 id="more-h" className="h-section">Pantry &amp; more</h2>
            <p className="body-muted">Dry goods and specialty products to round out every order. Ask us for the current range and pricing.</p>
          </Reveal>
          <div className="feature-grid">
            {ambient.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 110}>
                <div className="info-card lift">
                  <IconChip name={c.icon} color={c.color} />
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  <span className="info-card__brands">Brands: {c.brands}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BrochureBand
        image={IMAGES.idiyappam}
        title="Want the full product list?"
        text="Get our brochure with every product, pack size and case configuration."
      />
    </>
  );
}
