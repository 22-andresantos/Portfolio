import './Project.css';
import useScrollReveal from '../../hooks/useScrollReveal.js';
import standImage from '../../images/Stand.png';
import preciosaImage from '../../images/Preciosa.png';

const projects = [
  {
    number: '01',
    tag: 'Cursino Automóveis',
    title: 'Stand de carros',
    url: 'https://cursino-automoveis.vercel.app/',
    image: standImage,
    imageAlt: 'Página do projeto Cursino Automóveis',
    description:
      'Criado para a Cursino Automóveis, interface em react.js,utilizando a API do Supabase para gerenciar os dados dos carros..',
    tone: 'cyan',
  },
  {
    number: '02',
    tag: 'A Preciosa',
    title: 'E-commerce de semi-joias',
    url: 'https://preciosa-joias.vercel.app/',
    image: preciosaImage,
    imageAlt: 'Página do projeto A Preciosa',
    description:
      'Criado para a A Preciosa, interface em react.js, utilizando a API do Supabase para gerenciar os dados dos produtos..',
    tone: 'purple',
  },
];

function Project() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`project scroll-reveal ${isVisible ? 'scroll-reveal--visible' : ''}`}
      id='projetos'
    >
      <div className='project__heading'>
        <div>
          <div className='project__label'>
            <span>03</span> Trabalhos em destaque
          </div>
          <h2>
            Projetos{' '}
            <span className='project__gradient-text'>desenvolvidos.</span>
          </h2>
        </div>
      </div>

      <div className='project__grid'>
        {projects.map((project) => (
          <article
            className={`project__card ${project.tone}`}
            key={project.number}
          >
            <div className='project__visual'>
              <img
                className='project__image'
                src={project.image}
                alt={project.imageAlt}
              />
              <span className='project__number'>{project.number}</span>
            </div>

            <div className='project__info'>
              <a
                className='project__link'
                href={project.url}
                target='_blank'
                rel='noopener noreferrer'
              >
                Visitar projeto ↗
              </a>

              <span className='project__tag'>{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Project;
