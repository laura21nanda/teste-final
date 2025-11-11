'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import api from '../lib/api';

export default function useRegistro() {
  const router = useRouter();
  const [form, setForm] = useState({
    nome: '',
    usuario: '',
    senha: '',
    confirmeSenha: '',
    email: ''
  });

  if (form.senha && form.confirmeSenha && form.senha !== form.confirmeSenha) {
    alert('As senhas não estão iguais');
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const { nome, usuario, senha, email } = form;

    api.post('/users/register', { name: nome, username: usuario, password: senha, email })
      .then(() => {
        Swal.fire('Sucesso', 'Usuário cadastrado com sucesso!', 'success')
          .then(() => router.push('/'));
      })
      .catch(() => Swal.fire('Erro', 'Não foi possível cadastrar o usuário.', 'error'));
  };

  return { form, handleChange, handleRegister };
}
