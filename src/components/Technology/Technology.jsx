import { Code2 } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal.js';

import './Technology.css';

const skills = [
  {
    number: '01',
    title: 'Front-end',
    color: 'cyan',
    description: 'Interfaces rápidas, responsivas e acessíveis.',
    tools: ['React', 'JavaScript', 'CSS'],
  },

  {
    number: '02',
    title: 'Back-end',
    color: 'purple',
    description:
      'APIs e lógica de negócio com foco em clareza e confiabilidade.',
    tools: ['Node.js', 'APIs REST', 'Banco de dados'],
  },
];

function Technology() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <article
      ref={ref}
      className={`specialties scroll-reveal ${isVisible ? 'scroll-reveal--visible' : ''}`}
      id='especialidades'
    >
      <div className='specialties__heading'>
        <div className='specialties__label'>
          <span>02</span> Minhas especialidades
        </div>
        <h2>
          Duas áreas.{' '}
          <span className='specialties__muted-heading'>
            Uma visão completa.
          </span>
        </h2>

        <p>Da primeira interação visual à lógica que faz tudo acontecer.</p>
      </div>

      <div className='specialties__skill-grid'>
        {skills.map((skill) => (
          <section
            className={`specialties__skill-card ${skill.color}`}
            key={skill.number}
          >
            <div className='specialties__skill-top'>
              <span>{skill.number} / ESPECIALIDADE</span>
              <Code2 size={19} />
            </div>
            <h3>
              {skill.title}
              <span>.</span>
            </h3>
            <p>{skill.description}</p>

            <div className='specialties__skill-tools'>
              {skill.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>

            <div className='specialties__skill-glow' />
          </section>
        ))}
      </div>
    </article>
  );
}

export default Technology;
