import "./animation-study.css";

export default function StudyAnimation() {
  return (
    <div className="study-anim" aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Lamp */}
        <g className="lamp">
          <rect x="85" y="20" width="30" height="8" rx="4" fill="#f6a623" />
          <rect x="95" y="28" width="10" height="40" fill="#8b98a5" />
          <path d="M70 68 L130 68 L120 90 L80 90 Z" fill="#f6a623" opacity="0.3" />
          <circle cx="100" cy="85" r="15" fill="#f6a623" opacity="0.15" />
        </g>
        {/* Books */}
        <g className="book">
          <rect x="40" y="120" width="120" height="12" rx="3" fill="#16f2b3" opacity="0.8" />
          <rect x="50" y="108" width="100" height="12" rx="3" fill="#8228ec" opacity="0.8" />
          <rect x="60" y="96" width="80" height="12" rx="3" fill="#f626af" opacity="0.8" />
        </g>
        {/* Stars */}
        <circle className="star" cx="50" cy="40" r="3" fill="#16f2b3" />
        <circle className="star" cx="150" cy="50" r="2.5" fill="#f6a623" />
        <circle className="star" cx="160" cy="30" r="2" fill="#16f2b3" />
        <circle className="star" cx="40" cy="60" r="2" fill="#8228ec" />
        {/* Sparkle dots */}
        <circle cx="45" cy="130" r="1.5" fill="#fff" opacity="0.4" />
        <circle cx="155" cy="115" r="1.5" fill="#fff" opacity="0.3" />
        <circle cx="155" cy="128" r="1" fill="#fff" opacity="0.5" />
      </svg>
    </div>
  );
}
