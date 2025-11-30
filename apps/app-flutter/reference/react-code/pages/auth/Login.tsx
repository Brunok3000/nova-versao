import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { useDatabase } from '@contexts/DatabaseContext';
import { useApp } from '@contexts/AppContext';
import { useToast } from '@contexts/ToastContext';

export default function Login() {
  const navigate = useNavigate();
  const { getUserByEmail, verifyPassword } = useDatabase();
  const { switchAccount } = useApp();
  const { addToast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validações básicas
    if (!email || !password) {
      addToast('Email e senha são obrigatórios.', 'error');
      setIsLoading(false);
      return;
    }

    // Buscar usuário pelo email
    const foundUser = getUserByEmail(email);

    if (foundUser) {
      // Verificar senha
      const isPasswordValid = await verifyPassword(password, foundUser.passwordHash);

      if (isPasswordValid) {
        // Remover passwordHash antes de passar para switchAccount
        const { passwordHash, ...userWithoutPassword } = foundUser;

        // Chamar switchAccount para logar o usuário e redirecionar
        switchAccount(userWithoutPassword);

        // O redirecionamento agora é tratado pelo switchAccount e HomeRedirector
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      } else {
        addToast('Email ou senha inválidos.', 'error');
        setIsLoading(false);
      }
    } else {
      addToast('Email ou senha inválidos.', 'error');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="w-full h-full flex relative z-10">
        {/* Espaçador Esquerdo */}
        <div className="hidden md:block md:w-1/2 lg:w-7/12" />

        {/* Área de Conteúdo à Direita */}
        <div className="w-full md:w-1/2 lg:w-5/12 flex items-center justify-center p-4 md:p-8 lg:p-12">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-lg bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl"
          >
            <div className="text-center mb-8">
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-6"
              >
                <img
                  src="/assets/logo.png"
                  alt="Meu Agito Logo"
                  className="w-20 h-20 mx-auto drop-shadow-lg"
                />
              </motion.div>

              <motion.h1
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-white mb-2 tracking-tight"
              >
                Bem-vindo de volta
              </motion.h1>

              <motion.p
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-zinc-400 text-sm"
              >
                Conecte-se aos melhores eventos e experiências da sua cidade.
              </motion.p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="space-y-2"
              >
                <label className="text-sm font-medium text-zinc-300 ml-1">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-primary transition-colors" size={18} />
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-900/60 border border-zinc-700/50 rounded-xl py-3.5 pl-10 pr-4 text-zinc-100 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-zinc-600"
                    required
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-zinc-300 ml-1">Senha</label>
                  <Link to="/forgot-password" className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
                    Esqueceu a senha?
                  </Link>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-primary transition-colors" size={18} />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-900/60 border border-zinc-700/50 rounded-xl py-3.5 pl-10 pr-4 text-zinc-100 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-zinc-600"
                    required
                  />
                </div>
              </motion.div>

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-orange-600 hover:from-primary/90 hover:to-orange-600/90 text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-8 shadow-lg shadow-primary/25 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : <>Entrar <ArrowRight size={18} /></>}
              </motion.button>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 text-center"
            >
              <p className="text-zinc-500 text-sm">
                Não tem uma conta?{' '}
                <Link to="/register" className="text-white font-medium hover:text-primary transition-colors">
                  Criar conta agora
                </Link>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}