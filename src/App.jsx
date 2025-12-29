import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
// import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main className="layout">
        <Home />
        <Services />
        <About />
        <Projects />
        {/* <Resume /> */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
