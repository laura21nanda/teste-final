'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import api from '../lib/api';

export default function useLogin() {
  const router = useRouter();
  const [form, setForm] = useState({ usuario: '', senha: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const { usuario, senha } = form;

    api.post('/users/auth', { username: usuario, password: senha })
      .then(response => {
        localStorage.setItem('logged', 'true');
        localStorage.setItem('userName', response.data.name);
        router.push('/dashboard');
      })
      .catch(() => Swal.fire('Erro', 'Usuário ou senha incorretos!', 'error'));
  };

  return { form, handleChange, handleLogin };
}
