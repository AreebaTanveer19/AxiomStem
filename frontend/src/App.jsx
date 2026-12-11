import AboutSection from './components/sections/AboutSection.jsx'
import CurriculaSection from './components/sections/CurriculaSection.jsx'
import HeroSection from './components/sections/HeroSection.jsx'
import LessonsSection from './components/sections/LessonsSection.jsx'
import PedagogySection from './components/sections/PedagogySection.jsx'
import RegistrationSection from './components/sections/RegistrationSection.jsx'
import SubjectsSection from './components/sections/SubjectsSection.jsx'
import TestimonialsSection from './components/sections/TestimonialsSection.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import SiteHeader from './components/layout/SiteHeader.jsx'

function App() {
  return (
    <div className="overflow-hidden bg-white text-slate-900">
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <SubjectsSection />
        <CurriculaSection />
        <PedagogySection />
        <LessonsSection />
        <TestimonialsSection />
        <RegistrationSection />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
