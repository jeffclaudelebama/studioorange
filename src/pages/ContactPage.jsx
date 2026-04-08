import { Seo } from '../components/Seo';
import { Hero, Section } from '../components/Sections';
import { company } from '../content/site';

export function ContactPage() {
  return (
    <>
      <Seo title="Contact | Studio Orange" description="Coordonnées et formulaire de contact Studio Orange since 2010, LTD." />
      <Hero
        title="Entrer en contact avec Studio Orange"
        text="Partagez votre besoin de modernisation numérique. Nous vous répondons avec un cadre de travail clair et structuré."
      />

      <Section title="Coordonnées">
        <div className="contact-grid">
          <article className="card">
            <h3>{company.name}</h3>
            <p>{company.ukAddress}</p>
            <p>{company.gaAddress}</p>
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <p>
              <a href={`tel:${company.phone.replace(/\s+/g, '')}`}>{company.phone}</a>
            </p>
            <p>Companies House number : {company.companiesHouse}</p>
            <p>
              <a href={company.linktree} target="_blank" rel="noreferrer">
                Linktree
              </a>
            </p>
            <p>Facebook (lien à compléter)</p>
            <p>Instagram (lien à compléter)</p>
          </article>

          <form className="card" action="#" method="post">
            <h3>Formulaire de contact</h3>
            <label htmlFor="name">Nom et fonction</label>
            <input id="name" name="name" type="text" required />

            <label htmlFor="organization">Organisation</label>
            <input id="organization" name="organization" type="text" required />

            <label htmlFor="email">Email professionnel</label>
            <input id="email" name="email" type="email" required />

            <label htmlFor="message">Besoin</label>
            <textarea id="message" name="message" rows="5" required />

            <button type="submit" className="btn btn-primary">Envoyer</button>
          </form>
        </div>
      </Section>
    </>
  );
}
