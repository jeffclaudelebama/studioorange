import { NavLink } from 'react-router-dom';
import { navigation, company } from '../content/site';

function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <NavLink to="/" className="brand">
          <span>Studio Orange</span>
          <small>since 2010, LTD</small>
        </NavLink>
        <nav aria-label="Navigation principale" className="nav-links">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <section>
          <h3>{company.name}</h3>
          <p>
            Partenaire privé de digitalisation institutionnelle et opérationnelle, orienté conception,
            développement et déploiement de solutions numériques robustes.
          </p>
          <p>
            Nouveau domaine cible : <strong>{company.targetDomain}</strong>
          </p>
        </section>

        <section>
          <h3>Navigation</h3>
          <ul>
            {navigation.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>Coordonnées</h3>
          <ul>
            <li>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <a href={`tel:${company.phone.replace(/\s+/g, '')}`}>{company.phone}</a>
            </li>
            <li>{company.ukAddress}</li>
            <li>{company.gaAddress}</li>
            <li>Companies House number : {company.companiesHouse}</li>
          </ul>
        </section>

        <section>
          <h3>Liens</h3>
          <ul>
            <li>
              <a href={company.linktree} target="_blank" rel="noreferrer">
                Linktree
              </a>
            </li>
            <li>{company.social.facebook ? <a href={company.social.facebook}>Facebook</a> : 'Facebook (lien à compléter)'}</li>
            <li>{company.social.instagram ? <a href={company.social.instagram}>Instagram</a> : 'Instagram (lien à compléter)'}</li>
          </ul>
        </section>
      </div>
    </footer>
  );
}

export function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
