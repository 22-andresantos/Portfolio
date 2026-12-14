import { ArrowDown, ArrowRight } from 'lucide-react';

import './Header.css';

import PortifolioDev from '../../images/Portifolio_Dev.png';

function Header() {
  return (
    <header className='hero' id='inicio'>
      <div className='hero__copy'>
        <h1>
          Olá, eu sou
          <br />o André<span className='hero__gradient-text'>.</span>
        </h1>
        <p className='hero__lead'>
          Desenvolvedor <span className='hero__text-cyan'>front-end</span> e{' '}
          <span className='hero__text-purple'>back-end</span>, criando
          experiências digitais do início ao fim.
        </p>
        <p className='hero__note'>
          Transformo ideias em produtos digitais claros, úteis e feitos para
          funcionar.
        </p>
        <div className='hero__actions'>
          <a className='button button-primary' href='#projetos'>
            Explorar projetos <ArrowRight size={17} />
          </a>
          <a className='button button-quiet' href='#sobre'>
            Conhecer meu trabalho <ArrowDown size={16} />
          </a>
        </div>
      </div>

      <div className='hero__image'>
        <img
          src={PortifolioDev}
          alt='Imagem Portifolio Dev'
          className='hero__image-img'
        />
      </div>

      <div className='hero__index'>
        01 <span>/</span> 04
      </div>
    </header>
  );
}

export default Header;
