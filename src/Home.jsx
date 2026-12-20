import { useMemo, useRef, useState } from 'react';
import { Search, Sparkles, ChevronRight } from './Icons.jsx';
import { PRODUCTS, OCCASIONS, FEATURED } from './data.js';

export default function Home({ onOpenCollection }) {
  const [query, setQuery] = useState('');
  const [occasion, setOccasion] = useState(null);
  const input = useRef(null);

  // Occasion collections, filtered by the chip and the search text.
  const collections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OCCASIONS.filter((o) => (!occasion || o === occasion) && (!q || o.toLowerCase().includes(q) || PRODUCTS.some((p) => p.occasions.includes(o) && (p.name + ' ' + p.brand).toLowerCase().includes(q))))
      .map((o) => ({ id: o, title: o, items: PRODUCTS.filter((p) => p.occasions.includes(o)) }));
  }, [query, occasion]);

  return (
    <div className="home">
      <button type="button" className="hero" onClick={() => onOpenCollection(FEATURED.id)}>
        <img src={FEATURED.img} alt="" />
        <span className="chip-glass">Curated collection</span>
        <span className="hero-txt">
          <small>{FEATURED.eyebrow}</small>
          <strong>{FEATURED.title}</strong>
          <em>Explore Collection <ChevronRight size={16} /></em>
        </span>
      </button>

      <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
        <Search size={18} />
        <input ref={input} type="search" placeholder="Search by occasion or style..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search by occasion or style" />
        <button type="button" className="ai" aria-label="Style with AI" onClick={() => input.current?.focus()}><Sparkles size={18} /></button>
      </form>

      <div className="chips" role="group" aria-label="Occasions">
        {OCCASIONS.map((o) => (
          <button key={o} type="button" aria-pressed={occasion === o} className={occasion === o ? 'on' : ''} onClick={() => setOccasion(occasion === o ? null : o)}>{o}</button>
        ))}
      </div>

      <div className="sec-h"><h2>Collections</h2>{(occasion || query) && <button type="button" className="link-caps" onClick={() => { setOccasion(null); setQuery(''); }}>Clear</button>}</div>
      {collections.length === 0 && <p className="empty">No collections match “{query}”. Try an occasion like Brunch.</p>}
      <div className="colls">
        {collections.map((c) => (
          <button key={c.id} type="button" className="coll" onClick={() => onOpenCollection(c.id)}>
            <span className="coll-imgs">{c.items.slice(0, 2).map((p) => <img key={p.id} src={p.img} alt="" loading="lazy" />)}</span>
            <span className="coll-txt"><strong>{c.title}</strong><small>{c.items.length} {c.items.length === 1 ? 'piece' : 'pieces'} picked for you</small></span>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
    </div>
  );
}
