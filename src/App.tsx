import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { FreeToolsPage } from './pages/FreeToolsPage';
import { GSTInvoicingPage } from './pages/GSTInvoicingPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { InvoiceGeneratorPage } from './pages/InvoiceGeneratorPage';
import { FreelancePage } from './pages/FreelancePage';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen relative overflow-x-hidden">
        <AnimatedBackground />
        <div className="relative z-10">
          <Header />
          <div style={{ paddingTop: '80px' }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/free-tools" element={<FreeToolsPage />} />
              <Route path="/gst-invoicing" element={<GSTInvoicingPage />} />
              <Route path="/invoice-generator" element={<InvoiceGeneratorPage />} />
              <Route path="/freelance" element={<FreelancePage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </div>
    </Router>
  );
}
