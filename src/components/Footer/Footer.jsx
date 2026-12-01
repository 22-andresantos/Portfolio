import { Github, Linkedin, Mail } from 'lucide-react';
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
        <span className='footer__text-cyan'>.</span>
      </p>

      <div className='footer__social-links'>
        <a href='mailto:andreandradesp123@gmail.com' aria-label='Enviar e-mail'>
          <Mail size={17} />
        </a>
        <a
          href='https://www.linkedin.com/in/andradesantosdev'
          aria-label='LinkedIn'
        >
          <Linkedin size={17} />
        </a>
        <a href='https://github.com/22-andresantos' aria-label='GitHub'>
          <Github size={17} />
        </a>
      </div>

      <span className='footer__copyright'>
        © {new Date().getFullYear()} André
      </span>
    </footer>
  );
}

export default Footer;
