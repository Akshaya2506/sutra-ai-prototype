// iPhone 16 frame on larger screens; the app fills the screen on phones.
const StatusIcons = () => (
  <span className="sbi" aria-hidden="true">
    <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
    <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="19" height="8" rx="2" /><rect x="24" y="4" width="2" height="4" rx="1" opacity=".4" /></svg>
  </span>
);

export default function PhoneShell({ light = false, children }) {
  return (
    <div className="phone">
      <div className="scr">
        <div className="isl" aria-hidden="true" />
        <div className={'sb' + (light ? ' lt' : '')}>
          <span>9:41</span>
          <StatusIcons />
        </div>
        {children}
      </div>
    </div>
  );
}
