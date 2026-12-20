import { useCallback, useEffect, useRef, useState } from 'react';
import PhoneShell from './components/PhoneShell.jsx';
import TopBar from './components/TopBar.jsx';
import TabBar from './components/TabBar.jsx';
import Toast from './components/Toast.jsx';
import Splash from './screens/Splash.jsx';
import SignIn from './screens/SignIn.jsx';
import Home from './screens/Home.jsx';
import Collection from './screens/Collection.jsx';
import Creators from './screens/Creators.jsx';
import Saved from './screens/Saved.jsx';
import Profile from './screens/Profile.jsx';
import { PRODUCTS, FEATURED, PROFILE } from './data.js';

export default function App() {
  const [stage, setStage] = useState('splash'); // splash | signin | app
  const [tab, setTab] = useState('home');
  const [collection, setCollection] = useState(null); // open collection id, or null
  const [saved, setSaved] = useState(['silk-midi', 'linen-blazer', 'wide-leg', 'cashmere']);
  const [bag, setBag] = useState([]);
  const [profile, setProfile] = useState(PROFILE);
  const [toast, setToast] = useState('');
  const timer = useRef(null);
  const body = useRef(null);

  const say = useCallback((text) => {
    clearTimeout(timer.current);
    setToast(text);
    timer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  // Every screen opens at the top.
  useEffect(() => { body.current?.scrollTo(0, 0); }, [tab, collection, stage]);

  const toggleSave = (id) => {
    const on = saved.includes(id);
    setSaved(on ? saved.filter((x) => x !== id) : [...saved, id]);
    say(on ? 'Removed from saved' : 'Saved to your collection');
  };
  const addToBag = (id) => {
    if (bag.includes(id)) return say('Already in your bag');
    setBag([...bag, id]);
    say('Added to bag');
  };
  const goTab = (t) => { setCollection(null); setTab(t); };

  const openCollection = (id) => setCollection(id);
  const collectionItems = collection === FEATURED.id
    ? FEATURED.items.map((id) => PRODUCTS.find((p) => p.id === id))
    : PRODUCTS.filter((p) => p.occasions.includes(collection));
  const collectionTitle = collection === FEATURED.id ? FEATURED.title : collection;

  if (stage === 'splash') return <PhoneShell light><Splash onDone={() => setStage('signin')} /></PhoneShell>;
  if (stage === 'signin') {
    return (
      <PhoneShell light>
        <SignIn onSignIn={({ email }) => { setProfile((p) => ({ ...p, email })); setStage('app'); setTab('home'); }} onToast={say} />
        <Toast text={toast} />
      </PhoneShell>
    );
  }

  let screen;
  let top = <TopBar bagCount={bag.length} onBag={() => say(bag.length ? `${bag.length} in your bag` : 'Your bag is empty')} />;
  if (collection) {
    screen = <Collection title={collectionTitle} items={collectionItems} saved={saved} bag={bag} onBack={() => setCollection(null)} onToggleSave={toggleSave} onAddToBag={addToBag} />;
  } else if (tab === 'home') {
    screen = <Home onOpenCollection={openCollection} />;
  } else if (tab === 'creators') {
    screen = <Creators onToast={say} />;
  } else if (tab === 'saved') {
    top = <TopBar title="Saved Items" onClose={() => goTab('home')} />;
    screen = <Saved saved={saved} bag={bag} onToggleSave={toggleSave} onAddToBag={addToBag} onBrowse={() => goTab('home')} />;
  } else {
    top = <TopBar title="Profile" bagCount={bag.length} onBag={() => say(bag.length ? `${bag.length} in your bag` : 'Your bag is empty')} />;
    screen = <Profile key={profile.email} profile={profile} savedCount={saved.length} onSave={(p) => { setProfile(p); say('Changes saved'); }} onOpenSaved={() => goTab('saved')} onSignOut={() => setStage('signin')} onToast={say} />;
  }

  return (
    <PhoneShell>
      {top}
      <main className="body" ref={body}>{screen}</main>
      <TabBar active={tab} onTab={goTab} />
      <Toast text={toast} />
    </PhoneShell>
  );
}
