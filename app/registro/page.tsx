'use client';

import Link from 'next/link';
import useRegistro from '../hooks/useRegistro';
import './Registro.css';

export default function Registro() {
  const { form, handleChange, handleRegister } = useRegistro();

  return (
    <section>
      <div className="formulario">
        <form onSubmit={handleRegister}>
          <h1>Cadastro de Usuário</h1>

          <input onChange={handleChange} type="text" name="nome" placeholder="Nome Completo" />
          <input onChange={handleChange} type="email" name="email" placeholder="E-mail" />
          <input onChange={handleChange} type="nascimento" name="nascimento" placeholder="Data de Nascimento" />
          <input onChange={handleChange} type="password" name="senha" placeholder="Senha" />

          <div className="btn-cont">
            <button type="submit">Registrar</button>
            <Link href="/">Cadastre sua ONG aqui! Cadastre agora</Link>
          </div>
        </form>
      </div>
      <div className="image"></div>
    </section>
  );
}
