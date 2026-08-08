import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/hero/Hero';
import { StorySection } from './components/story/StorySection';
import { MenuSection } from './components/menu/MenuSection';

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal">
      <Header />
      <main>
        <Hero />
        <StorySection />
        <MenuSection />
      </main>
      <Footer />
    </div>
  );
}
