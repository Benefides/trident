import { useParams } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { Button, Eyebrow, Tag } from '../components/ui.jsx';
import { PageBanner, ProductCard } from '../components/sections.jsx';
import { categoryPath, getCategory, getProduct, getProducts } from '../lib/catalog.js';
import usePageTitle from '../hooks/usePageTitle.js';
import NotFound from './NotFound.jsx';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug);
  usePageTitle(product ? `${product.name} — ${product.brand}` : 'Product not found');
  if (!product) return <NotFound />;

  const category = getCategory(product.category);
  const related = getProducts({ category: product.category }).filter((p) => p.slug !== product.slug).slice(0, 4);
  const parents = [{ to: '/products', label: 'Products' }];
  if (category) parents.push({ to: categoryPath(category), label: category.name });

  return (
    <>
      <PageBanner
        title={product.name}
        parents={parents}
        text={`${product.brand} · ${product.desc}`}
        image={product.packShot ? null : product.image}
        bars={['var(--blue)', 'var(--green)']}
      />

      <section className="section" aria-labelledby="details-h">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <Reveal dir="left">
            <img className={`clip-para product-hero__img${product.packShot ? ' product-hero__img--pack' : ''}`} src={product.image} alt={`${product.brand} ${product.name}`} />
          </Reveal>
          <Reveal dir="right" className="stack" style={{ gap: 22 }}>
            {category && <Tag color="blue">{category.name}</Tag>}
            <h2 id="details-h" className="h-section">{product.name}</h2>
            <p className="body-muted">{product.desc}</p>
            <dl className="spec-list">
              <dt>Brand</dt><dd>{product.brand}</dd>
              <dt>Pack size</dt><dd>{product.packSize || 'On request'}</dd>
              <dt>Storage</dt><dd>{category?.storage === 'frozen' ? 'Keep frozen' : 'Store in a cool, dry place'}</dd>
              <dt>Price</dt><dd>Trade pricing on request</dd>
            </dl>
            {/* When the shop launches, the price and an Add to Cart button go here. */}
            <div className="btn-row" style={{ marginTop: 8 }}>
              <Button to="/contact" icon="arrowRight">Enquire About This Product</Button>
              <Button to="/become-a-customer" variant="outline">Become a Customer</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--paper" aria-labelledby="related-h" style={{ paddingTop: 96, paddingBottom: 104 }}>
          <div className="container stack" style={{ gap: 40, alignItems: 'stretch' }}>
            <Reveal className="stack" style={{ gap: 14 }}>
              <Eyebrow color="green">More {category ? category.name : 'products'}</Eyebrow>
              <h2 id="related-h" className="h-section">You may also stock</h2>
            </Reveal>
            <div className="card-grid">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 4) * 90}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
