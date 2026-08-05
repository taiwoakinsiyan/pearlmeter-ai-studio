import { Hero } from './components/Hero';
import { ProblemSolution } from './components/ProblemSolution';
import { FeaturesProcess } from './components/FeaturesProcess';
import { SocialPricing } from './components/SocialPricing';
import { FooterFAQ } from './components/FooterFAQ';
import { ChatWidget } from './components/ChatWidget';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-brand-600 selection:text-white font-sans antialiased">
      <Hero />
      <ProblemSolution />
      <FeaturesProcess />
      <SocialPricing />
      <FooterFAQ />
      <ChatWidget />
    </div>
  );
}
