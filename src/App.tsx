import { ThemeProvider } from './components/theme-provider';
import { Navbar } from './components/navbar';
import { HeroSection } from './components/hero-section';
import { SolutionsPreview } from './components/solutions-preview';
import { Testimonials } from './components/testimonials';
import { AboutSection } from './components/about-section';
import { Leadership } from './components/leadership';
import { SolutionsSection } from './components/solutions-section';
import { IndustriesSection } from './components/industries-section';
import { ResearchSection } from './components/research-section';
import { CareersSection } from './components/careers-section';
import { BlogSection } from './components/blog-section';
import { ContactSection } from './components/contact-section';
import { Footer } from './components/footer';
import { Toaster } from './components/ui/sonner';
import { AdminAccess } from './components/admin-access';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <HeroSection />
          <SolutionsPreview />
          <Testimonials />
          <AboutSection />
          <Leadership />
          <SolutionsSection />
          <IndustriesSection />
          <ResearchSection />
          <CareersSection />
          <BlogSection />
          <ContactSection />
        </main>
        <Footer />
        <Toaster />
        <AdminAccess />
      </div>
    </ThemeProvider>
  );
}