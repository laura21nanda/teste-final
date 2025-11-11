'use client';
import './Home.css';

export default function Home() {
  return (
    <section>
     <main className='Home-container'>
      <header className='Navbar'>
        
         <div className="logo">
         <img className="logo" src="logo.png" alt="logotipo" />
        </div>
          <nav>
            <li><a href="#sobre">Sobre nós</a></li>
            <li><a href="#projeto">Projeto</a></li>
            <li><a href="#envolva">Envolva-se</a></li>
        </nav>
        <button className='Doeaqui'>Doe Aqui</button>
      </header>

      <div className="Banner">
            <div className='banner-img'>
        <img className="banner" src="Banner.png" alt="banner" />
      </div>
      </div>
      <div className='Texto-principal'>
        <p>
          Milhares de pessoas ainda enfrentam a insegurança alimentar todos os dias.
          Nosso objetivo é mudar essa realidade, conectando quem pode doar com quem mais precisa.
          Aqui, você pode fazer a diferença - seja doando alimentos, tempo ou esperança.
          Encontre pontos de coleta, conheça projetos sociais e participe dessa rede solidária
          que transforma vidas, um prato de comida por vez.
        </p>
      </div>

      <div className='card-doar'>
        <div className='card-img'>
          <img  className='img-card' src="card.png" alt="imagem" />
        </div>
        <div className='texto-card'>
          <h1>Doe alimentos aqui</h1>
          <p>
            Através das doações, conectamos quem quer ajudar com quem mais precisa.
            Transforme sua solidariedade em alimento e ajude a escrever
            novas histórias de esperança.
          </p>
        </div>
        <button className='Doehoje'>Doe hoje</button>
      </div>

      <div className='frase'>
        <p>
          Enquanto houver um prato vazio, nossa missão não termina.
        </p>
      </div>

      <div className='card2-doar'>
        <div className='card-img'>
          <img  className='img-card' src="card2.png" alt="imagem" />
        </div>
        <div className='texto-card'>
          <h1>Cada centavo conta</h1>
          <p>
            Ao doar um valor simbólico, você faz parte de uma 
            rede que acredita em um mundo sem fome. Cada centavo doado
             se transforma em alimento, dignidade e esperança para quem mais precisa.
          </p>
        </div>
        <button className='Doehoje'>Doe hoje</button>
      </div>
     </main>
    </section>
  );
}
