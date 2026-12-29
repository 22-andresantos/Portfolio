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
            Atualmente moro em Portugal, sou Junior Developer Full Stack,
            Bacharel em Engenharia de Produção e apaixonado por tecnologia,
            estou em busca de oportunidades para aplicar meus conhecimentos e
            crescer profissionalmente.
          </p>
          <p>
            Recentemente, concluí o meu curso de Desenvolvimento Web Full Stack
            na TripleTen, onde desenvolvi projetos práticos utilizando HTML,
            CSS, JavaScript, React, Node.js, Express e MongoDB. Ao longo da
            formação, também adquiri experiência com criação e integração de
            APIs REST, autenticação e autorização com JWT, tratamento de erros,
            validação de dados, Git, GitHub e publicação de aplicações.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
