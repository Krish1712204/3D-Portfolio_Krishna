import { About, Certifications, Contact, Experience, Footer, Hero, Navbar, Projects, Skills } from "./components";

const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
