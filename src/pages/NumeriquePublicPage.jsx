import { Seo } from '../components/Seo';
import { Hero, Section, CardGrid } from '../components/Sections';

export function NumeriquePublicPage() {
  return (
    <>
      <Seo title="Numérique public | Studio Orange" description="Perspective de Studio Orange sur les enjeux de modernisation numérique des organisations publiques au Gabon." />
      <Hero
        title="Comprendre les dynamiques du numérique public"
        text="Studio Orange intervient comme acteur privé de mise en œuvre, en appui aux organisations qui modernisent leurs systèmes, leurs services et leurs procédures."
      />

      <Section title="Transformations en cours">
        <CardGrid
          items={[
            { title: 'Souveraineté numérique', text: 'Renforcer la maîtrise des actifs numériques et la continuité des services.' },
            { title: 'Hébergement local', text: 'Anticiper les contraintes d’implantation et de gouvernance des environnements.' },
            { title: 'Interopérabilité', text: 'Fluidifier les échanges entre plateformes, directions et référentiels.' },
            { title: 'Cybersécurité', text: 'Réduire les risques et intégrer des pratiques de sécurité dès la conception.' },
            { title: 'Structuration de la donnée', text: 'Améliorer la qualité, la disponibilité et la lisibilité des informations.' },
            { title: 'Modernisation des procédures', text: 'Faire évoluer les circuits internes pour améliorer la performance administrative.' },
          ]}
        />
      </Section>

      <Section title="Position de Studio Orange">
        <p className="section-intro">
          Studio Orange ne se substitue pas aux institutions publiques. Notre rôle est d’apporter une capacité privée de conception, développement et déploiement pour concrétiser des objectifs de modernisation.
        </p>
      </Section>
    </>
  );
}
