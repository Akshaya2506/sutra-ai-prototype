import { Home, Sparkles, Heart, User } from './Icons.jsx';

const TABS = [
  ['home', 'Home', Home],
  ['creators', 'Creators', Sparkles],
  ['saved', 'Saved', Heart],
  ['profile', 'Profile', User],
];

export default function TabBar({ active, onTab }) {
  return (
    <nav className="tabbar" aria-label="App tabs">
      {TABS.map(([id, label, Icon]) => (
        <button key={id} type="button" className={active === id ? 'on' : ''} aria-label={label} aria-current={active === id ? 'page' : undefined} onClick={() => onTab(id)}>
          <Icon size={22} />
          <i aria-hidden="true" />
        </button>
      ))}
    </nav>
  );
}
