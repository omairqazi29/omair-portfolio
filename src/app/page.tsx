import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Awards from '@/components/Awards';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-blue-400/30">
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
      <Awards />
      <Footer />
    </main>
  );
}
