import { MotionConfig } from 'framer-motion';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { ResumeModal } from './components/Resume';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Education } from './components/sections/Education';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Highlights } from './components/sections/Highlights';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Statement } from './components/sections/Statement';
import { useTheme } from './hooks/useTheme';

// VITE_PREVIEW=true: hosted under a sub-path you don't control (e.g. a Claude preview link), so skip the 404 page.
// BASE_URL is '/' normally, or '/<repo>/' when built for a GitHub Pages project site.
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
const path = window.location.pathname.replace(/\/+$/, '');
const isHome =
  import.meta.env.VITE_PREVIEW === 'true' || path === base || path === `${base}/index.html`;

export default function App() {
  const { theme, toggle } = useTheme();

  if (!isHome) return <NotFound />;

  return (
    <MotionConfig reducedMotion="user">
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Statement />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Highlights />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <ResumeModal />
    </MotionConfig>
  );
}
