import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';

export default function LoginScreen() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-redeOffWhite p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-redeOrange rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-2">
            R
          </div>
          <CardTitle className="text-2xl font-bold">Bem-vindo de volta!</CardTitle>
          <p className="text-sm text-muted-foreground">Entre para acessar sua rede.</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="seu@email.com" required />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Senha</label>
                <Link to="/forgot-password" className="text-xs text-redeOrange hover:underline">
                  Esqueceu a senha?
                </Link>
              </div>
              <Input type="password" placeholder="••••••••" required />
            </div>
            
            <Button type="submit" className="w-full bg-redeOrange hover:bg-redeOrange-dark" size="lg">
              Entrar
            </Button>

            <div className="text-center text-sm">
              Não tem uma conta?{' '}
              <Link to="/register" className="text-redeOrange font-bold hover:underline">
                Cadastre-se
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
