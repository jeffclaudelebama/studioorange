import { Seo } from '../components/Seo';
import { Hero, Section, CardGrid } from '../components/Sections';

export function OffresPage() {
  const offers = [
    {
      title: 'Audit et cadrage de digitalisation',
      text: 'Clarifier les enjeux, le périmètre et les priorités de transformation.',
      points: ['Besoins couverts : diagnostic, priorisation, feuille de route.', 'Bénéfices : vision partagée, décisions éclairées, trajectoire réaliste.'],
    },
    {
      title: 'Architecture et conception de plateformes',
      text: 'Poser une base technique et fonctionnelle robuste.',
      points: ['Besoins couverts : architecture, parcours, flux, gouvernance.', 'Bénéfices : cohérence d’ensemble, interopérabilité, évolutivité.'],
    },
    {
      title: 'Développement de solutions métiers et institutionnelles',
      text: 'Concevoir des outils numériques alignés sur les usages des équipes.',
      points: ['Besoins couverts : outils métiers, portails, applications internes.', 'Bénéfices : fiabilité opérationnelle, meilleure qualité de service.'],
    },
    {
      title: 'Digitalisation des procédures et circuits internes',
      text: 'Moderniser les étapes de traitement et de validation.',
      points: ['Besoins couverts : workflows, traçabilité, normalisation des processus.', 'Bénéfices : réduction des frictions, gain de lisibilité, meilleure continuité.'],
    },
    {
      title: 'Déploiement, accompagnement et amélioration continue',
      text: 'Sécuriser la mise en service et piloter les ajustements.',
      points: ['Besoins couverts : lancement, accompagnement des équipes, itérations.', 'Bénéfices : adoption progressive, stabilité, performance durable.'],
    },
  ];

  return (
    <>
      <Seo title="Offres | Studio Orange" description="Offres de Studio Orange pour cadrer, concevoir, développer et déployer des solutions numériques institutionnelles." />
      <Hero
        title="Des offres conçues pour les transformations numériques structurantes"
        text="Chaque offre répond à des besoins concrets de modernisation, avec une logique d’exécution claire et progressive."
      />
      <Section title="Nos offres">
        <CardGrid items={offers} />
      </Section>
    </>
  );
}
