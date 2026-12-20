import ProductCard from './ProductCard.jsx';
import { PRODUCTS } from './data.js';

export default function Saved({ saved, bag, onToggleSave, onAddToBag, onBrowse }) {
  const items = PRODUCTS.filter((p) => saved.includes(p.id));
  return (
    <div className="page">
      <h2 className="page-h">Your Collection</h2>
      <p className="page-sub">{items.length} {items.length === 1 ? 'item' : 'items'} saved</p>
      {items.length === 0 ? (
        <div className="empty-box">
          <p>Nothing saved yet. Tap the heart on any piece to keep it here.</p>
          <button type="button" className="btn-primary" onClick={onBrowse}>Browse collections</button>
        </div>
      ) : (
        <div className="grid">
          {items.map((p) => (
            <ProductCard key={p.id} item={p} saved inBag={bag.includes(p.id)} onToggleSave={onToggleSave} onAddToBag={onAddToBag} />
          ))}
        </div>
      )}
    </div>
  );
}
