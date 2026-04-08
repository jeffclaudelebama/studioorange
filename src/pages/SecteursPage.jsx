import { Seo } from '../components/Seo';
import { Hero, Section, CardGrid } from '../components/Sections';

export function SecteursPage() {
  return (
    <>
      <Seo title="Secteurs | Studio Orange" description="Secteurs cibles de Studio Orange pour la transformation numérique institutionnelle." />
      <Hero
        title="Des interventions adaptées aux organisations à fort enjeu de modernisation"
        text="Studio Orange structure ses interventions selon les réalités opérationnelles de chaque type d’organisation."
      />
      <Section title="Cibles prioritaires">
        <CardGrid
          items={[
            { title: 'Administrations publiques', text: 'Digitalisation de services, procédures et interactions internes.' },
            { title: 'Directions générales', text: 'Outils de pilotage, de coordination et de performance opérationnelle.' },
            { title: 'Établissements publics', text: 'Plateformes métier fiables et alignées sur les missions institutionnelles.' },
            { title: 'Agences', text: 'Dispositifs numériques orientés exécution et qualité de service.' },
            { title: 'Grandes organisations', text: 'Structuration de systèmes d’information et modernisation des circuits.' },
            { title: 'Structures en modernisation numérique', text: 'Accompagnement progressif vers des environnements robustes.' },
          ]}
        />
      </Section>
    </>
  );
}
