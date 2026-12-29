import { useRef } from 'react';
import { Download, FileText, X } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal.js';
import './About.css';

function About() {
  const { ref, isVisible } = useScrollReveal();
  const resumeDialogRef = useRef(null);

  const openResume = () => resumeDialogRef.current?.showModal();
  const closeResume = () => resumeDialogRef.current?.close();

  return (
    <section className='about' id='sobre'>
      <div className='about__label'>
        <span>01</span> SOBRE MIM
      </div>
      <div
        ref={ref}
        className={`about__content scroll-reveal ${isVisible ? 'scroll-reveal--visible' : ''}`}
      >
        <h2>
          Do primeiro rascunho
          <br />
          ao <span className='about__gradient-text'>último detalhe.</span>
        </h2>

        <div className='about__copy'>
          <p>
            Atualmente moro em Portugal, sou Junior Developer Full Stack,
            Bacharel em Engenharia de Produção e apaixonado por tecnologia,
            estou em busca de oportunidades para aplicar meus conhecimentos e
            crescer profissionalmente.
          </p>
          <p>
            Recentemente, concluí o meu curso de Desenvolvimento Web Full Stack
            na TripleTen, onde desenvolvi projetos práticos utilizando HTML,
            CSS, JavaScript, React, Node.js, Express e MongoDB. Ao longo da
            formação, também adquiri experiência com criação e integração de
            APIs REST, autenticação e autorização com JWT, tratamento de erros,
            validação de dados, Git, GitHub e publicação de aplicações.
          </p>
        </div>
      </div>

      <div className='about__actions'>
        <button
          className='button button-primary'
          type='button'
          onClick={openResume}
        >
          <FileText size={17} /> Ver currículo
        </button>
      </div>

      <dialog
        className='about__resume-dialog'
        ref={resumeDialogRef}
        aria-labelledby='about-resume-title'
        onClick={(event) => {
          if (event.target === resumeDialogRef.current) closeResume();
        }}
      >
        <div className='about__resume-header'>
          <div>
            <span className='about__resume-eyebrow'>CURRÍCULO</span>
            <h2 id='about-resume-title'>André Santos</h2>
          </div>
          <div className='about__resume-controls'>
            <a
              className='about__resume-download'
              href='/curriculo.pdf'
              download
              aria-label='Baixar currículo em PDF'
            >
              <Download size={17} />
            </a>
            <button
              className='about__resume-close'
              type='button'
              onClick={closeResume}
              aria-label='Fechar currículo'
            >
              <X size={19} />
            </button>
          </div>
        </div>
        <iframe
          className='about__resume-preview'
          src='/curriculo.pdf#view=FitH'
          title='Currículo de André Santos'
        />
      </dialog>
    </section>
  );
}

export default About;
