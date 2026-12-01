import { ArrowDown, ArrowRight, Code2, Mail } from 'lucide-react';

import Footer from './components/Footer/Footer.jsx';

import NavLink from './components/NavLink/NavLink.jsx';

const skills = [
  {
    number: '01',
    title: 'Front-end',
    color: 'cyan',
    description:
      'Interfaces rápidas, responsivas e acessíveis, pensadas para pessoas.',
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

const projects = [
  {
    number: '01',
    tag: 'EM CONSTRUÇÃO',
    title: 'Seu próximo projeto',
    description:
      'Este espaço vai mostrar um projeto seu, o problema que ele resolve e as tecnologias usadas.',
    tone: 'cyan',
  },
  {
    number: '02',
    tag: 'EM CONSTRUÇÃO',
    title: 'Uma ideia que ganhou vida',
    description:
      'Adicione aqui uma aplicação ou experiência que represente o que você sabe fazer.',
    tone: 'purple',
  },
];

function App() {
return (
  <>
    <NavLink />
    <main>
      <section className='hero section-wrap' id='inicio'>
        <div className='hero-copy'>
          <div className='eyebrow'>
            <span className='status-dot' /> PORTFÓLIO PESSOAL{' '}
            <span className='eyebrow-line' />
          </div>
          <h1>
            Olá, eu sou
            <br />o André<span className='gradient-text'>.</span>
          </h1>
          <p className='hero-lead'>
            Desenvolvedor <span className='text-cyan'>front-end</span> e{' '}
            <span className='text-purple'>back-end</span>, criando experiências
            digitais do início ao fim.
          </p>
          <p className='hero-note'>
            Transformo ideias em produtos digitais claros, úteis e feitos para
            funcionar.
          </p>
          <div className='hero-actions'>
            <a className='button button-primary' href='#projetos'>
              Explorar projetos <ArrowRight size={17} />
            </a>
            <a className='button button-quiet' href='#sobre'>
              Conhecer meu trabalho <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <div
          className='hero-art'
          aria-label='Ilustração abstrata de código conectando front-end e back-end'
          role='img'
        >
          <div className='orbit orbit-one' />
          <div className='orbit orbit-two' />
          <div className='orbit orbit-three' />
          <div className='code-card'>
            <div className='code-top'>
              <span />
              <span />
              <span />
              <i>portfolio.jsx</i>
            </div>
            <div className='code-body'>
              <span className='code-line'>
                <b>01</b>
                <em>const</em> <strong>ideia</strong> = <q>transformar</q>;
              </span>
              <span className='code-line'>
                <b>02</b>
                <em>const</em> <strong>interface</strong> = <q>criar</q>;
              </span>
              <span className='code-line'>
                <b>03</b>
                <em>const</em> <strong>impacto</strong> = <q>entregar</q>;
              </span>
              <span className='code-line'>
                <b>04</b>
              </span>
              <span className='code-line'>
                <b>05</b>
                <em>export default</em> <strong>André</strong>;
              </span>
            </div>
          </div>
          <div className='float-tag tag-front'>
            <span className='tag-dot cyan-dot' /> FRONT-END
          </div>
          <div className='float-tag tag-back'>
            <span className='tag-dot purple-dot' /> BACK-END
          </div>
          <div className='art-caption'>
            IDEIAS EM CÓDIGO <span>✳</span> CÓDIGO EM EXPERIÊNCIAS
          </div>
        </div>
        <a className='scroll-hint' href='#sobre'>
          <span /> role para explorar
        </a>
        <div className='hero-index'>
          01 <span>/</span> 04
        </div>
      </section>

      <section className='about section-wrap' id='sobre'>
        <div className='section-label'>
          <span>01</span> SOBRE MIM
        </div>
        <div className='about-content'>
          <h2>
            Do primeiro rascunho
            <br />
            ao <span className='gradient-text'>último detalhe.</span>
          </h2>
          <div className='about-copy'>
            <p>
              Gosto de entender como as coisas funcionam — e de transformar esse
              entendimento em experiências digitais simples e bem construídas.
            </p>
            <p>
              Este portfólio está começando junto com a minha jornada. Aqui vou
              compartilhar o que estou aprendendo, criando e melhorando a cada
              projeto.
            </p>
          </div>
        </div>
      </section>

      <section className='specialties section-wrap' id='especialidades'>
        <div className='section-heading'>
          <div>
            <div className='section-label'>
              <span>02</span> O QUE ESTOU CONSTRUINDO
            </div>
            <h2>
              Duas áreas.{' '}
              <span className='muted-heading'>Uma visão completa.</span>
            </h2>
          </div>
          <p>Da primeira interação visual à lógica que faz tudo acontecer.</p>
        </div>
        <div className='skill-grid'>
          {skills.map((skill) => (
            <article className={`skill-card ${skill.color}`} key={skill.number}>
              <div className='skill-top'>
                <span>{skill.number} / ESPECIALIDADE</span>
                <Code2 size={19} />
              </div>
              <h3>
                {skill.title}
                <span>.</span>
              </h3>
              <p>{skill.description}</p>
              <div className='skill-tools'>
                {skill.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              <div className='skill-glow' />
            </article>
          ))}
        </div>
      </section>

      <section className='projects section-wrap' id='projetos'>
        <div className='section-heading'>
          <div>
            <div className='section-label'>
              <span>03</span> TRABALHOS SELECIONADOS
            </div>
            <h2>
              Projetos em <span className='gradient-text'>construção.</span>
            </h2>
          </div>
          <p>
            Os próximos passos ganham forma aqui. Em breve, projetos reais com
            histórias e aprendizados.
          </p>
        </div>
        <div className='project-grid'>
          {projects.map((project) => (
            <article
              className={`project-card ${project.tone}`}
              key={project.number}
            >
              <div className='project-visual'>
                <div className='visual-grid' />
                <div className='visual-symbol'>
                  {project.tone === 'cyan' ? '⌘' : '◈'}
                </div>
                <span className='project-number'>{project.number}</span>
              </div>
              <div className='project-info'>
                <span className='project-tag'>{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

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
            Se quiser trocar uma ideia sobre tecnologia e desenvolvimento, pode
            me escrever.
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
