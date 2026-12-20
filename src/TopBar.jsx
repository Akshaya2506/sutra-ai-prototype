import { Bell, Bag, Close } from './Icons.jsx';
import { Wordmark, Mark } from './Logo.jsx';

// title: null shows the full wordmark on the left; a string shows the mark and a centred title.
export default function TopBar({ title = null, bagCount = 0, onClose, onBag }) {
  return (
    <header className="topbar">
      {title ? <Mark /> : <Wordmark />}
      {title && <h1 className="tb-title">{title}</h1>}
      <div className="tb-actions">
        {onClose ? (
          <button type="button" className="round" aria-label="Close" onClick={onClose}><Close size={18} /></button>
        ) : (
          <>
            <button type="button" className="round" aria-label="Notifications"><Bell size={18} /></button>
            <button type="button" className="round" aria-label={`Bag, ${bagCount} items`} onClick={onBag}>
              <Bag size={18} />
              {bagCount > 0 && <b className="badge">{bagCount}</b>}
            </button>
          </>
        )}
      </div>
    </header>
  );
}
