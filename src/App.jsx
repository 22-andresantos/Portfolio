import Footer from './components/Footer/Footer.jsx';
import NavLink from './components/NavLink/NavLink.jsx';
import Header from './components/Header/Header.jsx';
import About from './components/About/About.jsx';
import Technology from './components/Technology/Technology.jsx';
import Project from './components/Project/Project.jsx';
import Contact from './components/Contact/Contact.jsx';

function App() {
  return (
    <>
      <NavLink />
      <main>
        <Header />
        <About />
        <Technology />
        <Project />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
