import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Building2, ArrowRight, Loader2, Briefcase } from 'lucide-react';
import { cn } from '@lib/utils';
import { useDatabase } from '@contexts/DatabaseContext';
import { useApp } from '@contexts/AppContext';
import { useToast } from '@contexts/ToastContext';
import { v4 as uuidv4 } from 'uuid';
import { User as UserType } from '@/types';

type AccountType = 'user' | 'partner';

export default function Register() {
  const navigate = useNavigate();
  const { saveUser, getAllUsers } = useDatabase();
  const { switchAccount } = useApp();
  const { addToast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [accountType, setAccountType] = useState<AccountType>('user');
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Apenas para validação no frontend

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validações básicas
    if (!email || !password || password.length < 8) {
      addToast('Email e senha (mínimo 8 caracteres) são obrigatórios.', 'error');
      setIsLoading(false);
      return;
    }

    if (accountType === 'user' && (!name || !lastName)) {
      addToast('Nome e sobrenome são obrigatórios para clientes.', 'error');
      setIsLoading(false);
      return;
    }

    if (accountType === 'partner' && !businessName) {
      addToast('Nome do negócio é obrigatório para parceiros.', 'error');
      setIsLoading(false);
      return;
    }

    // Verificar se o email já existe
    const existingUsers = getAllUsers();
    if (existingUsers.some(u => u.email === email)) {
      addToast('Este email já está em uso.', 'error');
      setIsLoading(false);
      return;
    }

    const newUserId = uuidv4();
    const userName = accountType === 'user' ? `${name} ${lastName}` : businessName;
    const userHandle = `@${userName.toLowerCase().replace(/\s/g, '')}`;

    const newUser: UserType & { password: string } = {
      id: newUserId,
      name: userName,
      handle: userHandle,
      email: email,
      password: password, // Incluir senha para ser hashada
      avatar: accountType === 'user' ? `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 100)}.jpg` : `https://source.unsplash.com/random/150x150?logo&sig=${Math.random()}`,
      followers: 0,
      following: 0,
      isVerified: false,
      isFollowing: false,
      friendshipStatus: 'none',
      accountType: accountType,
      bio: '',
      location: '',
      website: '',
    };

    if (accountType === 'partner') {
      newUser.businessInfo = {
        businessName: businessName,
        businessCategory: 'Outro', // Pode ser atualizado depois
        contactEmail: email,
        contactPhone: '',
        bannerUrl: '',
        gallery: [],
        servicesOffered: [],
        productsOffered: [],
      };
    }

    await saveUser(newUser);

    // Remover senha antes de passar para switchAccount
    const { password: _, ...userWithoutPassword } = newUser;

    // Chamar switchAccount para logar o novo usuário e redirecionar
    switchAccount(userWithoutPassword);

    // O redirecionamento agora é tratado pelo switchAccount e HomeRedirector
    // Não precisamos de um navigate explícito aqui, apenas um pequeno delay para a UI
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg glass rounded-2xl p-8 border border-white/10 shadow-2xl relative z-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Crie sua conta</h1>
          <p className="text-zinc-400 text-sm">Escolha como você quer usar o Rede</p>
        </div>

        {/* Account Type Toggle */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-900/50 rounded-xl mb-8 border border-white/5">
          <button
            type="button"
            onClick={() => setAccountType('user')}
            className={cn(
              "flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all duration-300",
              accountType === 'user'
                ? "bg-zinc-800 text-white shadow-lg ring-1 ring-white/10"
                : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <User size={18} />
            Sou Cliente
          </button>
          <button
            type="button"
            onClick={() => setAccountType('partner')}
            className={cn(
              "flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all duration-300",
              accountType === 'partner'
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <Building2 size={18} />
            Sou Parceiro
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {accountType === 'user' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300 ml-1">Nome</label>
                <input
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl py-3 px-4 text-zinc-100 focus:outline-none focus:border-primary transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300 ml-1">Sobrenome</label>
                <input
                  type="text"
                  placeholder="Sobrenome"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl py-3 px-4 text-zinc-100 focus:outline-none focus:border-primary transition-all"
                  required
                />
              </div>
            </div>
          )}

          {accountType === 'partner' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-2"
            >
              <label className="text-sm font-medium text-zinc-300 ml-1">Nome do Negócio</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <input
                  type="text"
                  placeholder="Ex: Pizzaria do João"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-zinc-100 focus:outline-none focus:border-primary transition-all"
                  required
                />
              </div>
            </motion.div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300 ml-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-zinc-100 focus:outline-none focus:border-primary transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300 ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input
                type="password"
                placeholder="Mínimo 8 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-zinc-100 focus:outline-none focus:border-primary transition-all"
                required
                minLength={8}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-white text-black hover:bg-zinc-200 font-bold py-3.5 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-6"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <>Criar Conta <ArrowRight size={18} /></>}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-zinc-500 text-sm">
            Já tem uma conta?{' '}
            <Link to="/login" className="text-white font-medium hover:underline decoration-primary decoration-2 underline-offset-4">
              Fazer Login
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}