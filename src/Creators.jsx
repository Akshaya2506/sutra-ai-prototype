import { useState } from 'react';
import { CREATOR } from './data.js';

export default function Creators({ onToast }) {
  const [applied, setApplied] = useState(false);
  return (
    <div className="creators">
      <div className="cr-card">
        <img src={CREATOR.img} alt={`${CREATOR.name}, featured creator`} />
        <span className="cr-chip">✦ Featured creator</span>
        <span className="cr-name">{CREATOR.name}</span>
        <span className="cr-style">{CREATOR.style}</span>
        <div className="cr-stats" aria-label="Creator terms">
          <span><b>10%</b><small>Commission</small></span>
          <i aria-hidden="true" />
          <span><b>∞</b><small>Potential</small></span>
        </div>
      </div>

      <h2 className="cr-h">Join Sutra Creators</h2>
      <p className="cr-sub">Curate collections, build authority, earn from your taste</p>

      <h3 className="cr-why">Why Join? <span aria-hidden="true">💫</span></h3>
      <div className="paid">
        <span className="paid-ic" aria-hidden="true">💰</span>
        <span className="paid-pill">10%</span>
        <strong>Get Paid</strong>
        <p>Earn 10% commission on every sale from your collections</p>
      </div>

      <button type="button" className="btn-primary" disabled={applied} onClick={() => { setApplied(true); onToast('Application sent. We’ll be in touch.'); }}>
        {applied ? 'Application sent' : 'Apply to be a creator'}
      </button>
    </div>
  );
}
