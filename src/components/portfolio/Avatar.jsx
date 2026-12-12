/** Profile picture with a letter fallback (so templates never show a broken image). */
export default function Avatar({ src, name, className = '' }) {
  if (src) {
    return <img src={src} alt={name} className={className} />;
  }
  return (
    <div className={`${className} flex items-center justify-center font-black select-none`} aria-label={name}>
      {(name || 'D').trim().charAt(0).toUpperCase() || 'D'}
    </div>
  );
}
