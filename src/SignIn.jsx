import { useState } from 'react';
import { Wordmark } from './Logo.jsx';
import { Google, Apple } from './Icons.jsx';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignIn({ onSignIn, onToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!EMAIL.test(email)) next.email = 'Enter an email like you@example.com';
    if (password.length < 6) next.password = 'Use at least 6 characters';
    setErrors(next);
    if (!Object.keys(next).length) onSignIn({ email });
  };

  return (
    <div className="signin">
      <form className="si-card" onSubmit={submit} noValidate>
        <Wordmark height={40} />
        <h1>Welcome Back</h1>
        <p className="si-sub">Sign in to continue your style journey</p>

        <label className="fld">
          <span>Email Address</span>
          <input type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} />
          {errors.email && <small className="err">{errors.email}</small>}
        </label>
        <label className="fld">
          <span>Password</span>
          <input type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} />
          {errors.password && <small className="err">{errors.password}</small>}
        </label>

        <div className="si-row">
          <label className="chk"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />Remember me</label>
          <button type="button" className="link" onClick={() => onToast('We’ve sent a reset link to your email')}>Forgot password?</button>
        </div>

        <button type="submit" className="btn-primary">Sign In</button>

        <div className="or"><span>or continue with</span></div>
        <div className="si-social">
          <button type="button" onClick={() => onSignIn({ email: 'akshaya@example.com' })}><Google />Google</button>
          <button type="button" onClick={() => onSignIn({ email: 'akshaya@example.com' })}><Apple />Apple</button>
        </div>
        <p className="si-foot">Don't have an account? <button type="button" className="link" onClick={() => onToast('Sign-up opens here in the full app')}>Sign up</button></p>
      </form>
    </div>
  );
}
