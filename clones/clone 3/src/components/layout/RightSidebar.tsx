import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { UserPlus, TrendingUp, Users, Circle } from 'lucide-react';

export function RightSidebar() {
  const trends = [
    { topic: "#FestivalDeVerao", posts: "2.4k posts" },
    { topic: "Restaurante Novo", posts: "1.2k posts" },
    { topic: "#Promoção", posts: "850 posts" },
  ];

  const friends = [
    { name: "Carlos Eduardo", status: "online", avatar: "https://i.pravatar.cc/150?u=carlos" },
    { name: "Julia Martins", status: "online", avatar: "https://i.pravatar.cc/150?u=julia" },
    { name: "Roberto Rocha", status: "offline", avatar: "https://i.pravatar.cc/150?u=roberto" },
    { name: "Fernanda Lima", status: "offline", avatar: "https://i.pravatar.cc/150?u=fernanda" },
  ];

  const suggestions = [
    { name: "Ana Silva", username: "@ana.s", avatar: "https://i.pravatar.cc/150?u=ana" },
    { name: "Café Central", username: "@cafecentral", avatar: "https://i.pravatar.cc/150?u=cafe" },
  ];

  return (
    <div className="w-full max-w-xs space-y-6">
      {/* Meus Amigos / Contatos */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Users className="h-4 w-4 text-redeOrange" /> Meus Amigos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {friends.map((friend, i) => (
            <div key={i} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors group">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-9 w-9 border border-gray-100">
                    <AvatarImage src={friend.avatar} />
                    <AvatarFallback>{friend.name[0]}</AvatarFallback>
                  </Avatar>
                  {friend.status === 'online' && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                  )}
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                  {friend.name}
                </span>
              </div>
            </div>
          ))}
          <Button variant="link" className="px-0 text-redeOrange w-full justify-start h-auto py-0 text-xs">
            Ver todos os contatos
          </Button>
        </CardContent>
      </Card>

      {/* Tópicos em Alta */}
      <Card className="sticky top-20">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-redeOrange" /> O que está rolando
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {trends.map((t, i) => (
            <div key={i} className="flex justify-between items-center cursor-pointer hover:bg-gray-50 p-2 rounded-md transition-colors">
              <div>
                <p className="font-bold text-sm">{t.topic}</p>
                <p className="text-xs text-muted-foreground">{t.posts}</p>
              </div>
            </div>
          ))}
          <Button variant="link" className="px-0 text-redeOrange h-auto py-0 text-xs">
            Ver mais tendências
          </Button>
        </CardContent>
      </Card>

      {/* Sugestões */}
      <Card className="sticky top-[300px]">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Sugestões para você</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {suggestions.map((s, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={s.avatar} />
                  <AvatarFallback>{s.name[0]}</AvatarFallback>
                </Avatar>
                <div className="overflow-hidden">
                  <p className="text-sm font-medium truncate w-24">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.username}</p>
                </div>
              </div>
              <Button size="icon" variant="ghost" className="h-8 w-8 text-redeOrange hover:bg-redeOrange/10">
                <UserPlus className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
