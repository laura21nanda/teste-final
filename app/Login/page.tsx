'use client';

import Link from 'next/link';
import useLogin from '../hooks/useLogin';
import './login.css';

export default function Home() {
  const { form, handleChange, handleLogin } = useLogin();

  return (
    <section>
      <div className="formulario">
        <form onSubmit={handleLogin}>
          <div className="logoTexto">
            <img className="logo" src="logo.png" alt="logotipo" />
          </div>

          <label htmlFor="usuario">Usuário</label>
          <input
            onChange={handleChange}
            type="text"
            name="usuario"
            placeholder="Digite seu usuário"
            value={form.usuario}
          />

          <label htmlFor="senha">Senha</label>
          <input
            onChange={handleChange}
            type="password"
            name="senha"
            placeholder="Digite sua senha"
            value={form.senha}
          />

          <button type="submit">Entrar</button>

          <Link href="/registro">Não tem uma conta? Cadastre-se</Link>
        </form>
      </div>
      <div className="image"></div>
    </section>
  );
}
