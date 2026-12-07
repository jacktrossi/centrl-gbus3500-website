import logos from '../integrationLogos.json';

export function Marquee() {
  const items = logos.map(({ name, svg }) => ({ name, src: `data:image/svg+xml,${encodeURIComponent(svg)}` }));
  return (
    <section className="marquee" aria-label="Illustrative integration ecosystem">
      <div className="marquee-heading">
        <p className="marquee-caption">Designed to connect with the tools you already use.</p>
        <p className="marquee-note">Planned integration ecosystem. Availability varies.</p>
      </div>
      <div className="marquee-window">
      <div className="marquee-track">
        <ul>
          {items.map(({ name, src }) => (
            <li key={name} data-app={name}><img src={src} alt="" width={30} height={30} /><span>{name}</span></li>
          ))}
        </ul>
        <ul aria-hidden="true">
          {items.map(({ name, src }) => (
            <li key={`dup-${name}`} data-app={name}><img src={src} alt="" width={30} height={30} /><span>{name}</span></li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
}
