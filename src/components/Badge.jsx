import { useId } from 'react';
import './Badge.css';

// Sello circular con texto que gira y una flecha al centro.
export default function Badge({ text, href, size = 150, color = 'red' }) {
  const id = useId().replace(/:/g, '');
  return (
    <a href={href} className={`badge badge--${color}`} style={{ width: size, height: size }} aria-label={text.replace(/•/g, '').trim()} data-cursor="Vamos">
      <svg className="badge__ring" viewBox="0 0 150 150" aria-hidden="true">
        <defs>
          <path id={`c${id}`} d="M75,75 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
        </defs>
        <text fontSize="11.5" fontWeight="600" letterSpacing="1.7">
          <textPath href={`#c${id}`}>{text.toUpperCase()}</textPath>
        </text>
      </svg>
      <svg className="badge__arrow" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17L17 7M9 7h8v8" />
      </svg>
    </a>
  );
}
