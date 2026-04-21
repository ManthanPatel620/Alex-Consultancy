import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import StatsSection from './components/StatsSection'
import ServiceGrid from './components/ServiceGrid'
import WhyChooseUs from './components/WhyChooseUs'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <ServiceGrid />
        <WhyChooseUs />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}

export default App
