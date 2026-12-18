import { PillIcon, BellIcon, ShieldIcon, CheckIcon } from "./Icons.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

// An original illustration drawn with SVG shapes:
// a friendly pharmacist pointing at a medicine schedule, with a capsule, a pill and a clock.
function AuthIllustration() {
  const rows = [
    { y: 96, color: "#0d9b76", done: true },
    { y: 138, color: "#f59e0b", done: false },
    { y: 180, color: "#3b82f6", done: false },
  ];

  return (
    <svg
      className="auth-illustration"
      viewBox="0 0 420 340"
      role="img"
      aria-label="Illustration of a pharmacist pointing at a medicine schedule"
    >
      <circle cx="218" cy="178" r="152" fill="#ffffff" opacity="0.26" />
      <circle cx="218" cy="178" r="106" fill="#ffffff" opacity="0.3" />

      {/* schedule card */}
      <g>
        <rect x="196" y="52" width="178" height="196" rx="22" fill="#ffffff" />
        <rect x="214" y="72" width="70" height="10" rx="5" fill="#0d9b76" />
        {rows.map((row) => (
          <g key={row.y}>
            <rect x="214" y={row.y} width="142" height="32" rx="11" fill="#eef7f3" />
            <circle cx="232" cy={row.y + 16} r="8" fill={row.color} />
            <rect x="248" y={row.y + 8} width="58" height="7" rx="3.5" fill="#9fc9bb" />
            <rect x="248" y={row.y + 19} width="36" height="5" rx="2.5" fill="#cfe9e0" />
            {row.done ? (
              <g>
                <circle cx="336" cy={row.y + 16} r="10" fill="#0d9b76" />
                <polyline
                  points={"331," + (row.y + 16) + " 335," + (row.y + 20) + " 341," + (row.y + 12)}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ) : (
              <circle cx="336" cy={row.y + 16} r="9" fill="none" stroke="#b6d8cc" strokeWidth="2.5" />
            )}
          </g>
        ))}
        <rect x="214" y="222" width="142" height="10" rx="5" fill="#cfe9e0" />
      </g>

      {/* pharmacist */}
      <g>
        {/* legs and shoes */}
        <rect x="86" y="268" width="17" height="50" rx="6" fill="#26405a" />
        <rect x="112" y="268" width="17" height="50" rx="6" fill="#26405a" />
        <rect x="80" y="312" width="27" height="11" rx="5" fill="#14212b" />
        <rect x="108" y="312" width="27" height="11" rx="5" fill="#14212b" />

        {/* body: green scrub + white coat */}
        <path d="M64 290 L70 186 Q108 168 146 186 L152 290 Z" fill="#ffffff" stroke="#b6d8cc" strokeWidth="2" />
        <path d="M92 182 L108 214 L124 182 Z" fill="#0d9b76" />
        <rect x="94" y="200" width="28" height="92" fill="#0d9b76" opacity="0.92" />
        <path d="M92 182 L108 214 L124 182 Q108 176 92 182 Z" fill="#0d9b76" />
        <path d="M70 186 L96 184 L108 218 L100 292 L64 290 Z" fill="#ffffff" stroke="#b6d8cc" strokeWidth="2" />
        <path d="M146 186 L120 184 L108 218 L116 292 L152 290 Z" fill="#ffffff" stroke="#b6d8cc" strokeWidth="2" />

        {/* stethoscope and name badge */}
        <path d="M96 186 Q96 226 108 232 Q120 226 120 186" fill="none" stroke="#14212b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="108" cy="234" r="5" fill="#14212b" />
        <rect x="124" y="226" width="16" height="10" rx="2" fill="#e4f6ef" stroke="#b6d8cc" />

        {/* arm pointing at the card */}
        <path d="M144 196 Q166 192 184 156" fill="none" stroke="#b6d8cc" strokeWidth="19" strokeLinecap="round" />
        <path d="M144 196 Q166 192 184 156" fill="none" stroke="#ffffff" strokeWidth="15" strokeLinecap="round" />
        <circle cx="187" cy="150" r="9" fill="#f2b38a" />

        {/* other arm */}
        <path d="M72 196 Q58 230 70 262" fill="none" stroke="#b6d8cc" strokeWidth="19" strokeLinecap="round" />
        <path d="M72 196 Q58 230 70 262" fill="none" stroke="#ffffff" strokeWidth="15" strokeLinecap="round" />
        <circle cx="71" cy="266" r="8" fill="#f2b38a" />

        {/* head */}
        <rect x="100" y="162" width="16" height="22" rx="6" fill="#f2b38a" />
        <circle cx="108" cy="140" r="27" fill="#f7c4a0" />
        <path d="M80 140 Q78 108 108 108 Q138 108 136 140 Q132 122 112 120 Q92 120 80 140 Z" fill="#3a2a22" />
        <circle cx="98" cy="144" r="3" fill="#14212b" />
        <circle cx="118" cy="144" r="3" fill="#14212b" />
        <path d="M98 154 Q108 162 118 154" fill="none" stroke="#14212b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="90" cy="152" r="4.5" fill="#f4a58a" opacity="0.55" />
        <circle cx="126" cy="152" r="4.5" fill="#f4a58a" opacity="0.55" />
      </g>

      {/* capsule */}
      <g className="float-a" transform="translate(8 40) rotate(-28 50 22)">
        <path d="M22 0 H50 V44 H22 A22 22 0 0 1 22 0 Z" fill="#0d9b76" />
        <path d="M50 0 H78 A22 22 0 0 1 78 44 H50 Z" fill="#ff8f70" />
        <rect x="14" y="8" width="38" height="6" rx="3" fill="#ffffff" opacity="0.35" />
      </g>

      {/* round pill */}
      <g className="float-b">
        <circle cx="372" cy="286" r="24" fill="#f59e0b" />
        <line x1="356" y1="286" x2="388" y2="286" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="364" cy="276" r="3.5" fill="#ffffff" opacity="0.5" />
      </g>

      {/* clock */}
      <g className="float-c">
        <circle cx="362" cy="54" r="30" fill="#ffffff" stroke="#0d9b76" strokeWidth="6" />
        <line x1="362" y1="54" x2="362" y2="36" stroke="#14212b" strokeWidth="4" strokeLinecap="round" />
        <line x1="362" y1="54" x2="374" y2="61" stroke="#0d9b76" strokeWidth="4" strokeLinecap="round" />
        <circle cx="362" cy="54" r="3.5" fill="#14212b" />
      </g>

      {/* plus signs */}
      <path d="M184 288 h20 M194 278 v20" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
      <path d="M30 150 h14 M37 143 v14" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

// Layout used by the Login and Register pages: colourful side panel + form
function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      <aside className="auth-side">
        <div className="auth-brand">
          <span className="logo-mark">
            <PillIcon size={20} />
          </span>
          <span>Medicine Reminder</span>
        </div>

        <AuthIllustration />

        <div className="auth-copy">
          <h2>Never miss a dose again</h2>
          <p>Plan your medicines, see what is due today and mark them as taken.</p>
          <ul className="auth-points">
            <li>
              <BellIcon size={18} /> Due Now, Upcoming and Missed labels
            </li>
            <li>
              <CheckIcon size={18} /> Mark medicines as taken in one tap
            </li>
            <li>
              <ShieldIcon size={18} /> Your list is private to your account
            </li>
          </ul>
        </div>
      </aside>

      <section className="auth-main">
        <ThemeToggle className="auth-theme" />

        <div className="auth-box">
          <div className="auth-mobile-brand">
            <span className="logo-mark">
              <PillIcon size={18} />
            </span>
            <span>Medicine Reminder</span>
          </div>

          <h1>{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>

          {children}

          <p className="auth-disclaimer">
            Student project. Not a real medical product. Sample data only.
          </p>
        </div>
      </section>
    </div>
  );
}

export default AuthLayout;
