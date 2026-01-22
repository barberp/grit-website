import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Coaches } from './components/Coaches';
import { Schedule } from './components/Schedule';
import { Pricing } from './components/Pricing';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-charcoal-900 text-white">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Coaches />
        <Schedule />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
