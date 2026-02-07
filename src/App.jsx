import Navbar from "./components/Navbar";
import HeroGallery from "./components/HeroGallery";
import ScheduleSection from "./components/ScheduleSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      {/* Sticky Navbar */}
      <Navbar />

      {/* HERO / GALLERY */}
      <section id="hero">
        <HeroGallery />
      </section>

      {/* SCHEDULE */}
      <section id="schedule">
        <ScheduleSection />
      </section>

     

      {/* CONTACT */}
      <section id="contact">
        <ContactSection />
      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
