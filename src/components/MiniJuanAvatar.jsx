import { useId } from "react";
import "./mini-juan-avatar.css";

export default function MiniJuanAvatar({ mood = "idle", compact = false }) {
  const id = useId();
  const paint = (name) => `url(#${id}-${name})`;
  return (
    <span className={`mini-avatar mini-avatar--${mood}${compact ? " mini-avatar--compact" : ""}`} aria-hidden="true">
      <svg viewBox={compact ? "23 17 136 151" : "0 -10 188 282"} focusable="false">
        <defs>
          <linearGradient id={`${id}-skin`} x2=".5" y2="1"><stop stopColor="#ffd4a9" /><stop offset="1" stopColor="#edaa7c" /></linearGradient>
          <linearGradient id={`${id}-hair`} x2=".75" y2="1"><stop stopColor="#584036" /><stop offset=".75" stopColor="#332724" /></linearGradient>
          <linearGradient id={`${id}-shell`} x2=".8" y2="1"><stop stopColor="#414654" /><stop offset=".6" stopColor="#282d38" /><stop offset="1" stopColor="#1b1e27" /></linearGradient>
        </defs>
        <g stroke="#19171c" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
          {!compact && <>
            <ellipse cx="94" cy="261" rx="47" ry="4" fill="#0c1015" opacity=".55" stroke="none" />
            <path d="m62 211-4 34 22 3 11-22 10 1 7 21 22-2-4-36Z" fill={paint("shell")} />
            <path d="m60 224 14 1-2 7-14-1m56-7 13-1 1 7-13 2" fill="#343a43" strokeWidth="2" />
            <path d="M59 241q10 3 20 1l2 12q-7 7-30 4-4-8 8-17Zm48 1q11 2 20-2 13 11 10 17-22 4-31-2Z" fill="#272c34" />
            <path d="M51 255q13 4 29-1m28 0q15 4 28 0" stroke="#e4eae6" strokeWidth="3" />
            <path d="m60 248 6-3m54 0 7 4" stroke="#41e6e2" />
            <path d="M62 171q-11 3-17 22l-4 9q1 6 11 7l14-19Z" fill={paint("shell")} />
            <path d="m45 195 11 5" stroke="#49eae3" />
            <path d="M42 201q-9 11-2 17 6 4 8-2 5 1 5-6l1-4Z" fill={paint("skin")} />
            <path d="M70 161q22-10 44 0l10 14 5 39q-34 8-68-1l2-37Z" fill="#20252c" />
            <path d="M65 163q4-7 14-8l6 14-6 39-18 6-2-34Zm48-8q12 2 15 10l4 47-18-4-8-39Z" fill={paint("shell")} />
            <path d="m81 174-6 30m34-29 7 29" fill="none" stroke="#34d9d6" strokeWidth="2.8" />
            <path d="m91 184-6 5 6 4m8-8 6 5-7 4" fill="none" stroke="#58efec" strokeWidth="2.6" />
            <path d="M81 156q13-4 25 0l-1 8q-10 9-22 0Z" fill={paint("skin")} />
          </>}
          <g className="avatar-head">
            {!compact && <g className="avatar-beacon">
              <path d="m113 35 12-30" fill="none" stroke="#53545b" />
              <circle cx="126" cy="3" r="9" fill="#123b42" stroke="#19262c" />
              <circle cx="126" cy="3" r="5" fill="#57fff3" stroke="none" />
            </g>}
            <path d="M42 108q-17-10-18 4-1 14 19 19m102-22q16-10 17 3 0 16-18 19" fill={paint("skin")} />
            <path d="M38 104q-2-59 52-61 55-2 58 49l-1 23q-2 33-31 45-24 11-49-3-30-16-29-53Z" fill={paint("skin")} />
            <path d="M40 118q6 15 23 20 8-11 30-9 22-3 29 8 15-6 23-22-1 30-29 44-23 11-48-2-25-14-28-39Z" fill="#674c40" stroke="none" />
            <path d="M67 141q9-11 25-9 17-2 26 8-5 13-24 15-20-1-27-14Z" fill={paint("skin")} stroke="none" />
            <path d="M39 109q-8-9-10-28l-4 3q-5-18 5-29l-5 2q1-18 20-28-3 7 1 10 13-20 31-22l-6 8q24-17 48-9l-8 5q21-3 34 12l-9-1q18 11 18 25l-5-3q10 19 0 36l-5 15-3-18q-2-14-14-20-12 6-23-1-12 10-27 5-15 4-20-2-11 5-14 21Z" fill={paint("hair")} />
            <path d="M38 62q8-17 24-24-6 9-3 13 12-17 32-22-7 7-5 12 13-12 25-12" fill="none" stroke="#795a48" strokeWidth="3" />
            <path d="M63 59q7 9 21 3m12-8q13 9 23 0m3-13q12 1 17 12" fill="none" stroke="#312526" />
            <g className="avatar-brows" fill="#382b28" stroke="none">
              <path d="M51 88q7-13 25-10 5 1 5 6-16-3-30 4Zm55-5q0-8 16-6 9 1 14 10-16-6-30-4Z" />
            </g>
            <g className="avatar-eyes">
              {[67,120].map((x) => <g key={x} transform={`translate(${x} 103)`}>
                <ellipse rx="14.2" ry="15.6" fill="#fff4de" strokeWidth="2" />
                <g className="avatar-gaze">
                  <ellipse rx="9.7" ry="12.1" fill="#68614b" strokeWidth="1.4" />
                  <ellipse rx="6.8" ry="9.2" fill="#272329" stroke="none" />
                  <circle cx="3" cy="-5" r="3.3" fill="#fff" stroke="none" />
                </g>
              </g>)}
            </g>
            <g fill="none" stroke="#d6d8cf" strokeWidth="2.8">
              <path d="M43 88q20-6 41-1 5 1 4 10l-2 12q-2 12-14 13H61q-13 0-15-12Zm57 0q24-6 43-1l-3 22q-2 12-14 13h-12q-12 0-14-12l-2-13q-1-6 2-9Zm-12 6q6-4 11 0" />
            </g>
            <path d="M94 113q-5 5-1 8" fill="none" stroke="#a66e51" strokeWidth="2.3" />
            <path d="M71 133q10-11 22-6 13-5 22 6-12-2-21 0-11-2-23 0Z" fill="#564034" stroke="none" />
            <path className="avatar-smile" d="M76 138q18 7 35-1-15 17-35 1Z" fill="#fff0da" strokeWidth="2.1" />
            <g className="avatar-speech"><ellipse cx="94" cy="141" rx="11" ry="6" fill="#663b36" /><path d="M87 138q6 2 13-1" stroke="#ffdebd" strokeWidth="2" /></g>
            <path d="M151 123q5 7-1 10-4 1-5-3" fill="none" stroke="#e1ded8" strokeWidth="2.3" />
          </g>
          {!compact && <g className="avatar-wave">
            <path d="M119 170q4-9 12-8l5-8 13 5q-2 23-16 25-10 2-14-5" fill={paint("shell")} />
            <path d="m136 160 10 4" stroke="#44e6df" strokeWidth="3" />
            <path d="M137 155q-4-4-6-10-1-4 2-5 2-1 6 4l-3-9q-1-5 2-5 3 0 6 9l-1-11q1-4 4-3 2 1 3 12l2-8q2-4 4-2 2 1-1 13l3-4q4-3 5 1 0 5-6 13l-7 8Z" fill={paint("skin")} strokeWidth="2.5" />
          </g>}
        </g>
      </svg>
    </span>
  );
}
