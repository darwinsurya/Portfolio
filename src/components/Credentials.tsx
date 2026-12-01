import { CERTIFICATES, type CertificateItem } from '../data/portfolioData';

function CredentialList({ items }: { items: CertificateItem[] }) {
  return (
    <ul className="credential-list">
      {items.map((item) => (
        <li key={item.id}>
          <a className="text-link" href={item.image} target="_blank" rel="noreferrer">{item.title}</a>
          <span>{item.issuer} · {item.date}</span>
        </li>
      ))}
    </ul>
  );
}

export function Credentials() {
  return (
    <section className="section credentials" id="credentials" aria-labelledby="credentials-title">
      <div className="shell">
        <h2 className="credentials__title" id="credentials-title">Credentials</h2>
        <CredentialList items={CERTIFICATES.slice(0, 4)} />
        <details className="credential-details">
          <summary>More credentials</summary>
          <CredentialList items={CERTIFICATES.slice(4)} />
        </details>
      </div>
    </section>
  );
}
