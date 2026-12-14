import './About.css';

function About() {
  return (
    <section className='about ' id='sobre'>
      <div className='about__label'>
        <span>01</span> SOBRE MIM
      </div>
      <div className='about__content'>
        <h2>
          Do primeiro rascunho
          <br />
          ao <span className='about__gradient-text'>último detalhe.</span>
        </h2>
        <div className='about__copy'>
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
  );
}

export default About;
