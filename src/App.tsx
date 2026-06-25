import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import About from "./components/About.tsx";
import Courses from "./components/Courses.tsx";
import Testimonials from "./components/Testimonials.tsx";
import Questions from "./components/Questions.tsx";
import CTASection from "./components/CTASection.tsx";
import Footer from "./components/Footer.tsx";

function App() {
  return (
    <div className="flex flex-1 min-h-screen flex-col ttransition-all ">
      <Navbar />
      <main className="flex flex-col justify-center items-center">
        <Hero />
        <About />
        <Courses />
        <Testimonials />
        <Questions />
        <CTASection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
