import { ArrowDown, ArrowRight, Code2, Mail } from 'lucide-react';
import Footer from './components/Footer/Footer.jsx';
import NavLink from './components/NavLink/NavLink.jsx';
import Header from './components/Header/Header.jsx';
import About from './components/About/About.jsx';
import Technology from './components/Technology/Technology.jsx';
import Project from './components/Project/Project.jsx';

function App() {
  return (
    <>
      <NavLink />
      <main>
        <Header />
        <About />
        <Technology />
        <Project />

        <section className='contact section-wrap' id='contato'>
          <div className='contact-panel'>
            <div className='contact-orb' />
            <div className='section-label'>
              <span>04</span> PRÓXIMO PASSO
            </div>
            <h2>
              Tem uma ideia?
              <br />
              <span className='gradient-text'>Vamos conversar.</span>
            </h2>
            <p>
              Se quiser trocar uma ideia sobre tecnologia e desenvolvimento,
              pode me escrever.
            </p>
            <a
              className='button button-primary'
              href='mailto:andreandradesp123@gmail.com'
            >
              Enviar um e-mail <Mail size={17} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
