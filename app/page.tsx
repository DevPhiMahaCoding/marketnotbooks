import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Showcase from '@/components/Showcase';
import QuoteForm from '@/components/QuoteForm';
import Footer from '@/components/Footer';


export default function Home() {
  return (
    <div className="app-wrapper">
      <Navigation />
      <Hero />
      <Showcase />
      <QuoteForm />
      <Footer />
    </div>
  );
}
