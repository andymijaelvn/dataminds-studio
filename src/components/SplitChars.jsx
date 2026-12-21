// Divide un texto en letras dentro de líneas con máscara, para animarlas una por una.
// Las letras de una misma palabra van juntas, así nunca se corta una palabra a la mitad.
// `parts` es una lista de { text, className } para poder mezclar estilos en una misma línea.
export default function SplitChars({ parts, lineClass = 'line' }) {
  const label = parts.map((p) => p.text).join('');
  let k = 0;
  return (
    <span className={lineClass}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="line__in">
        {parts.map((p, pi) => (
          <span key={pi} className={p.className}>
            {p.text.split(/( )/).map((tok, ti) =>
              tok === ' ' ? (
                ' '
              ) : tok ? (
                <span className="w" key={ti}>
                  {Array.from(tok).map((c) => (
                    <span className="ch" key={k++}>{c}</span>
                  ))}
                </span>
              ) : null
            )}
          </span>
        ))}
      </span>
    </span>
  );
}
