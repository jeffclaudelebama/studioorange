import { Seo } from '../components/Seo';
import { Hero, Section, CardGrid } from '../components/Sections';

export function HomePage() {
  return (
    <>
      <Seo
        title="Accueil | Studio Orange since 2010, LTD"
        description="Studio Orange conçoit et déploie des solutions numériques institutionnelles pour les organisations en modernisation au Gabon."
      />
      <Hero
        title="Concevoir et déployer des solutions numériques institutionnelles robustes"
        text="Studio Orange accompagne les administrations, directions générales et grandes structures dans la modernisation de leurs services, procédures et outils métiers."
        ctaPrimary={{ label: 'Découvrir nos offres', to: '/offres' }}
        ctaSecondary={{ label: 'Nous contacter', to: '/contact' }}
      />

      <Section
        title="Positionnement"
        intro="Studio Orange est un partenaire privé d’exécution, structuré pour cadrer, concevoir et développer des plateformes et dispositifs numériques à fort enjeu opérationnel."
      />

      <Section title="Les nouveaux enjeux du numérique">
        <CardGrid
          items={[
            { title: 'Souveraineté numérique', text: 'Concevoir des solutions alignées sur les priorités de maîtrise, de continuité et d’autonomie numérique.' },
            { title: 'Hébergement local', text: 'Préparer des architectures compatibles avec des contraintes d’hébergement local et de gouvernance des données.' },
            { title: 'Interopérabilité', text: 'Structurer des systèmes capables d’échanger proprement entre plateformes, services et référentiels.' },
            { title: 'Cybersécurité', text: 'Intégrer la sécurité dans les choix de conception, les accès, les flux et les procédures.' },
          ]}
        />
      </Section>

      <Section title="Ce que Studio Orange réalise">
        <CardGrid
          items={[
            { title: 'Cadrage de projets de digitalisation' },
            { title: 'Architecture de plateformes institutionnelles' },
            { title: 'Développement d’outils métiers' },
            { title: 'Digitalisation de procédures internes' },
            { title: 'Accompagnement au déploiement et à l’adoption' },
          ]}
        />
      </Section>

      <Section title="Méthode">
        <CardGrid
          items={[
            { title: '1. Diagnostic', text: 'Compréhension des enjeux métier, contraintes organisationnelles et attentes de service.' },
            { title: '2. Cadrage', text: 'Définition des priorités, des parcours, des flux et du périmètre opérationnel.' },
            { title: '3. Conception & développement', text: 'Production d’outils numériques sobres, fiables et maintenables.' },
            { title: '4. Déploiement progressif', text: 'Mise en service structurée, accompagnement des équipes et amélioration continue.' },
          ]}
        />
      </Section>

      <Section title="Domaines d’intervention">
        <p className="section-intro">
          Modernisation des procédures, outillage des directions, qualité de service, pilotage opérationnel,
          structuration des données et fiabilisation des échanges entre services.
        </p>
      </Section>

      <Section title="Pourquoi Studio Orange">
        <CardGrid
          items={[
            { title: 'Expérience continue depuis 2010' },
            { title: 'Ancrage gabonais et capacité d’exécution internationale' },
            { title: 'Approche orientée robustesse, lisibilité et pérennité' },
          ]}
        />
      </Section>

      <Section title="Bloc de confiance institutionnelle">
        <p className="section-intro">
          Studio Orange intervient comme partenaire privé de réalisation, avec une approche rigoureuse, sobre et orientée résultats opérationnels.
        </p>
      </Section>

      <Section title="Prêt à structurer votre prochain chantier numérique ?">
        <div className="cta-row">
          <a className="btn btn-primary" href="/contact">
            Échanger avec Studio Orange
          </a>
        </div>
      </Section>
    </>
  );
}
