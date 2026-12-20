import { Bag, Heart, Check } from './Icons.jsx';

export default function ProductCard({ item, saved, inBag, onToggleSave, onAddToBag }) {
  return (
    <article className="pcard">
      <div className="pimg">
        <img src={item.img} alt={item.alt} loading="lazy" />
        <button type="button" className={'pheart' + (saved ? ' on' : '')} aria-pressed={saved} aria-label={saved ? `Remove ${item.name} from saved` : `Save ${item.name}`} onClick={() => onToggleSave(item.id)}>
          <Heart size={16} filled={saved} />
        </button>
      </div>
      <div className="pbody">
        <p className="brand">{item.brand}</p>
        <h3>{item.name}</h3>
        <div className="prow">
          <span className="price">${item.price}</span>
          <button type="button" className={'pbag' + (inBag ? ' on' : '')} aria-label={inBag ? `${item.name} is in your bag` : `Add ${item.name} to bag`} onClick={() => onAddToBag(item.id)}>
            {inBag ? <Check size={16} sw={2.2} /> : <Bag size={16} />}
          </button>
        </div>
      </div>
    </article>
  );
}
