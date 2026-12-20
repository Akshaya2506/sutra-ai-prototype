import { useState } from 'react';
import { User, Heart, Box, Bell, Shield, ChevronRight, LogOut } from './Icons.jsx';

export default function Profile({ profile, savedCount, onSave, onOpenSaved, onSignOut, onToast }) {
  const [form, setForm] = useState(profile);
  const dirty = form.name !== profile.name || form.email !== profile.email || form.phone !== profile.phone;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="profile">
      <div className="pf-head">
        <span className="pf-av"><User size={26} /></span>
        <span><strong>{profile.name || 'Your name'}</strong><small>{profile.email}</small></span>
      </div>

      <form className="pf-card" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
        <h2>Account Details</h2>
        <label className="fld caps"><span>Full Name</span><input value={form.name} onChange={set('name')} autoComplete="name" /></label>
        <label className="fld caps"><span>Email Address</span><input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
        <label className="fld caps"><span>Phone Number</span><input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
        <button type="submit" className="btn-primary" disabled={!dirty}>Save Changes</button>
      </form>

      <ul className="pf-menu">
        <li><button type="button" onClick={onOpenSaved}><Heart size={19} />Saved Items<em>{savedCount}</em><ChevronRight size={16} /></button></li>
        <li><button type="button" onClick={() => onToast('No orders yet')}><Box size={19} />Order History<ChevronRight size={16} /></button></li>
        <li><button type="button" onClick={() => onToast('Notifications are on')}><Bell size={19} />Notifications<ChevronRight size={16} /></button></li>
        <li><button type="button" onClick={() => onToast('Privacy settings open here in the full app')}><Shield size={19} />Privacy &amp; Security<ChevronRight size={16} /></button></li>
        <li><button type="button" className="out" onClick={onSignOut}><LogOut size={19} />Sign out</button></li>
      </ul>
    </div>
  );
}
