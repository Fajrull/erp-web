import Header from "./components/Header"
import AboutSection from "./components/AboutSection"
import PricingSection from "./components/PricingSection"
import ContactSection from "./components/ContactSection"
import Footer from "./components/Footer"
import LoginModal from "./components/LoginModal"

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutSection />
      <PricingSection />
      <ContactSection />
      <Footer />
      <LoginModal />
    </div>
  )
}

export default App
