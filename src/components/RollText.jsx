import './RollText.css';

// Texto con letras duplicadas: al pasar el mouse por el elemento padre (.roll-host),
// cada letra "gira" hacia arriba, una detrás de otra. Las palabras pueden pasar a otra línea.
export default function RollText({ text, className = '' }) {
  let i = 0;
  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="roll-vis" aria-hidden="true">
        {text.split(/( )/).map((tok, ti) =>
          tok === ' ' ? (
            ' '
          ) : tok ? (
            <span className="roll-w" key={ti}>
              {Array.from(tok).map((c) => (
                <span className="roll-c" style={{ '--i': i++ }} key={i}>
                  <span>{c}</span>
                  <span>{c}</span>
                </span>
              ))}
            </span>
          ) : null
        )}
      </span>
    </span>
  );
}
