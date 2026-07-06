import { ReactLenis } from 'lenis/react';
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/home/Hero";
import { Features } from "./components/home/Features";
import { ProductShowcase } from "./components/home/ProductShowcase";
import { Pricing } from "./components/home/Pricing";
import { Testimonials } from "./components/home/Testimonials";
import { FAQ } from "./components/home/FAQ";

function App() {
  return (
    <ReactLenis root options={{ smoothWheel: true, duration: 1.5 }}>
      <div className="min-h-screen flex flex-col selection:bg-accent-purple/30 selection:text-white">
        <Navbar />
        
        <main className="flex-1">
          <Hero />
          <Features />
          <ProductShowcase />
          <Pricing />
          <Testimonials />
          <FAQ />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;
