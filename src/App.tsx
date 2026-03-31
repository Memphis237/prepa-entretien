import { Hero } from './components/Hero';
import { NonVerbal } from './components/NonVerbal';
import { ParaVerbal } from './components/ParaVerbal';
import { AttitudesSection } from './components/AttitudesSection';
import { EmotionsSection } from './components/EmotionsSection';
import { PhrasesSection } from './components/PhrasesSection';
import { TipsSection } from './components/TipsSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Hero />
      <NonVerbal />
      <ParaVerbal />
      <AttitudesSection />
      <EmotionsSection />
      <PhrasesSection />
      <TipsSection />
      <Footer />
    </div>
  );
}
