import Header from "../src/components/Header"
import AboutSection from "../src/components/AboutSection"
import PricingSection from "../src/components/PricingSection"
import ContactSection from "../src/components/ContactSection"
import Footer from "../src/components/Footer"

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
