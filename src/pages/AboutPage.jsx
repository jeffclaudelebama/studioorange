import { Seo } from '../components/Seo';
import { Hero, Section } from '../components/Sections';

export function AboutPage() {
  return (
    <>
      <Seo title="À propos | Studio Orange" description="Historique et positionnement de Studio Orange since 2010, LTD." />
      <Hero
        title="Studio Orange since 2010, LTD"
        text="Une continuité d’exécution depuis 2010, au service d’une modernisation numérique structurée entre le Gabon, l’Afrique et l’Europe."
      />

      <Section title="Historique">
        <p className="section-intro">
          Fondé en 2010 au Gabon, anciennement Design 241, Studio Orange est aujourd’hui une société de droit anglais opérant entre l’Afrique et l’Europe.
        </p>
      </Section>

      <Section title="Notre trajectoire">
        <p className="section-intro">
          L’ancrage gabonais demeure central. L’évolution de Studio Orange traduit une montée en exigence vers des missions de conception et de développement pour la digitalisation institutionnelle et opérationnelle.
        </p>
      </Section>

      <Section title="Vision long terme">
        <p className="section-intro">
          Construire des solutions numériques utiles, robustes et maintenables, capables de soutenir durablement la modernisation des organisations publiques et parapubliques.
        </p>
      </Section>
    </>
  );
}
