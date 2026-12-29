import { Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import useScrollReveal from '../../hooks/useScrollReveal.js';

import './Contact.css';

function Contact() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`contact scroll-reveal ${isVisible ? 'scroll-reveal--visible' : ''}`}
      id='contato'
    >
      <div className='contact__panel'>
        <div className='contact__orb' />
        <div className='contact__label'>
          <span>04</span> PRÓXIMO PASSO
        </div>
        <h2>
          Tem algum projeto em mente?
          <br />
          <span className='contact__gradient-text'>Vamos conversar.</span>
        </h2>
        <p>Envie uma mensagem, podemos colocar seu projeto em prática.</p>

        <div className='contact__button'>
          <a
            className='button button-primary'
            href='https://mail.google.com/mail/?view=cm&fs=1&to=andreandradesp123@gmail.com'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Enviar e-mail'
          >
            Enviar um e-mail <Mail size={17} />
          </a>

          <a
            className='button button-primary'
            href='https://api.whatsapp.com/send?phone=351964558078&text=Olá,%20gostaria%20de%20conversar%20sobre%20tecnologia%20e%20desenvolvimento.'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Visitar Whatsapp'
          >
            Enviar uma Mensagem <FaWhatsapp size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
