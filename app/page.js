import Navbar from "./components/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Tech from "./sections/Tech/Tech";
import Contact from "./sections/Contact/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About/>
      <Tech/>
      <Contact/>
    </main>
  );
}
