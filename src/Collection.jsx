import ProductCard from './ProductCard.jsx';
import { ChevronLeft } from './Icons.jsx';

export default function Collection({ title, items, saved, bag, onBack, onToggleSave, onAddToBag }) {
  return (
    <div className="page">
      <button type="button" className="back" onClick={onBack}><ChevronLeft size={18} />Home</button>
      <h2 className="page-h">{title}</h2>
      <p className="page-sub">{items.length} {items.length === 1 ? 'piece' : 'pieces'} · tap the heart to save</p>
      <div className="grid">
        {items.map((p) => (
          <ProductCard key={p.id} item={p} saved={saved.includes(p.id)} inBag={bag.includes(p.id)} onToggleSave={onToggleSave} onAddToBag={onAddToBag} />
        ))}
      </div>
    </div>
  );
}
