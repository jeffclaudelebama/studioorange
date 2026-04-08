import { Seo } from '../components/Seo';
import { Hero, Section, CardGrid } from '../components/Sections';

export function ExpertisePage() {
  return (
    <>
      <Seo title="Expertise | Studio Orange" description="Expertise de Studio Orange en digitalisation institutionnelle et développement de solutions métiers robustes." />
      <Hero
        title="Une expertise construite sur la continuité, la rigueur et l’exécution"
        text="L’évolution de Studio Orange s’appuie sur une expérience historique et une orientation claire vers la digitalisation institutionnelle et opérationnelle."
      />

      <Section title="Une évolution structurée">
        <p className="section-intro">
          Fondé en 2010 au Gabon, Studio Orange a renforcé sa capacité de conception et de développement pour répondre aux besoins des organisations en modernisation numérique.
        </p>
      </Section>

      <Section title="Ce que nous maîtrisons">
        <CardGrid
          items={[
            { title: 'Traduire un besoin organisationnel en dispositif numérique concret' },
            { title: 'Structurer un cadre projet réaliste et exécutable' },
            { title: 'Concevoir des plateformes et outils métiers robustes' },
            { title: 'Accompagner la mise en service et la montée en charge' },
          ]}
        />
      </Section>

      <Section title="Approche d’expertise">
        <CardGrid
          items={[
            { title: 'Vision stratégique', text: 'Aligner le numérique sur les priorités de gouvernance, de performance et de service.' },
            { title: 'Ingénierie de conception', text: 'Définir des architectures claires, cohérentes et évolutives.' },
            { title: 'Développement appliqué', text: 'Produire des outils fiables, maintenables et adaptés aux réalités opérationnelles.' },
          ]}
        />
      </Section>
    </>
  );
}
