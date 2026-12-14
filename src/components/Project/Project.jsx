import './Project.css';

const projects = [
  {
    number: '01',
    tag: 'Cursino Automóveis',
    title: 'Stand de carros',
    description:
      'Criado para a Cursino Automóveis, interface em react.js,utilizando a API do Supabase para gerenciar os dados dos carros..',
    tone: 'cyan',
  },
  {
    number: '02',
    tag: 'A Preciosa',
    title: 'E-commerce de semi-joias',
    description:
      'Criado para a A Preciosa, interface em react.js, utilizando a API do Supabase para gerenciar os dados dos produtos..',
    tone: 'purple',
  },
];

function Project() {
  return (
    <section className='project ' id='projetos'>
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
              <div className='project__visual-grid' />
              <div className='project__visual-symbol'>
                {project.tone === 'cyan' ? '⌘' : '◈'}
              </div>
              <span className='project__number'>{project.number}</span>
            </div>
            <div className='project__info'>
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
