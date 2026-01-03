import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';

import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <Menu />
          <InfoSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
