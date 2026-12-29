import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  return (
    <footer className='footer'>
      <a className='footer__brand' href='#inicio'>
        <span className='footer__brand-mark'>
          a<span>.</span>
        </span>
        <span className='footer__brand-name'>
          André Santos<span className='footer__brand-dot'>/Dev</span>
        </span>
      </a>

      <p>
        Feito com curiosidade e código
        <span className='footer__text-cyan'></span>
      </p>

      <div className='footer__social-links'>
        <a
          href='https://mail.google.com/mail/?view=cm&fs=1&to=andreandradesp123@gmail.com'
          target='_blank'
          rel='noopener noreferrer'
          aria-label='Enviar e-mail'
        >
          <Mail size={17} />
        </a>

        <a
          href='https://www.linkedin.com/in/andradesantosdev'
          target='_blank'
          rel='noopener noreferrer'
          aria-label='LinkedIn'
        >
          <FaLinkedin size={17} />
        </a>

        <a
          href='https://github.com/22-andresantos'
          target='_blank'
          rel='noopener noreferrer'
          aria-label='GitHub'
        >
          <FaGithub size={17} />
        </a>
      </div>

      <span className='footer__copyright'>
        © {new Date().getFullYear()} André
      </span>
    </footer>
  );
}

export default Footer;
