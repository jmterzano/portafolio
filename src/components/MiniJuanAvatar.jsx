export default function MiniJuanAvatar({ mood = "idle", compact = false }) {
  return (
    <div className={`mini-avatar mini-avatar--${mood} ${compact ? "mini-avatar--compact" : ""}`} aria-hidden="true">
      <span className="mini-avatar__halo" />
      <svg viewBox="0 0 240 240" role="presentation" focusable="false">
        <path className="mini-avatar__orbit mini-avatar__orbit--one" d="M35 148c32 37 138 50 170-7" />
        <path className="mini-avatar__orbit mini-avatar__orbit--two" d="M53 86c39-34 131-35 157 22" />
        <path className="mini-avatar__antenna" d="M120 42V26" />
        <circle className="mini-avatar__signal" cx="120" cy="20" r="7" />
        <path className="mini-avatar__hood" d="M63 151c0-57 20-93 57-93s57 36 57 93v41H63Z" />
        <path className="mini-avatar__face" d="M79 125c0-40 17-62 41-62s41 22 41 62c0 35-18 59-41 59s-41-24-41-59Z" />
        <path className="mini-avatar__hair" d="M82 102c4-28 22-45 38-45 22 0 36 15 40 43-13-9-23-12-37-12-15 0-27 5-41 14Z" />
        <g className="mini-avatar__eyes">
          <path d="M95 124c6-7 15-7 21 0" />
          <path d="M126 124c6-7 15-7 21 0" />
          <circle cx="106" cy="125" r="3" />
          <circle cx="137" cy="125" r="3" />
        </g>
        <path className="mini-avatar__mouth" d="M108 151c8 6 16 6 24 0" />
        <path className="mini-avatar__neck" d="M108 178h24v13h-24z" />
        <path className="mini-avatar__jacket" d="M70 201c7-20 22-31 38-31h24c18 0 33 11 38 31" />
        <path className="mini-avatar__zip" d="M120 177v37" />
        <path className="mini-avatar__code" d="m92 204-8 7 8 7m56-14 8 7-8 7" />
      </svg>
      <span className="mini-avatar__label">MJ</span>
    </div>
  );
}
