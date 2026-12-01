import { ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

import './NavLink.css';

function NavLink() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className='nav'>
      <a className='nav__brand' href='#inicio' aria-label='André, início'>
        <span className='nav__brand-mark'>
          a<span>.</span>
        </span>
        <span className='nav__brand-name'>
          andré<span className='nav__brand-dot'>/dev</span>
        </span>
      </a>

      <button
        className='nav__menu-toggle'
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <nav
        className={menuOpen ? 'navigation navigation-open' : 'navigation'}
        aria-label='Navegação principal'
      >
        <a href='#sobre' onClick={closeMenu}>
          Sobre
        </a>
        <a href='#especialidades' onClick={closeMenu}>
          Especialidades
        </a>
        <a href='#projetos' onClick={closeMenu}>
          Projetos
        </a>
        <a className='nav__contact' href='#contato' onClick={closeMenu}>
          Vamos conversar <ArrowRight size={15} />
        </a>
      </nav>
    </header>
  );
}

export default NavLink;
