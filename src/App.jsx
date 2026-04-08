import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ExpertisePage } from './pages/ExpertisePage';
import { OffresPage } from './pages/OffresPage';
import { NumeriquePublicPage } from './pages/NumeriquePublicPage';
import { SecteursPage } from './pages/SecteursPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/expertise" element={<ExpertisePage />} />
        <Route path="/offres" element={<OffresPage />} />
        <Route path="/numerique-public" element={<NumeriquePublicPage />} />
        <Route path="/secteurs" element={<SecteursPage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Layout>
  );
}
