import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, Image, Trash2, Camera, Star, MessageSquare } from 'lucide-react'; // Import Star and MessageSquare
import { useApp } from '@/context/AppContext'; // Import useApp
import { usePartner } from '@/context/PartnerContext'; // Import usePartner
import { formatCurrency } from '@/lib/utils'; // Import formatCurrency

const PartnerProfile = () => {
  const { currentUser } = useApp(); // Get current user (which is the partner in this context)
  const { reviews } = usePartner(); // Get reviews from PartnerContext

  const [banner, setBanner] = useState<string | null>(currentUser.businessInfo?.bannerUrl || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1950&q=80');
  const [gallery, setGallery] = useState<string[]>(currentUser.businessInfo?.gallery || [
    'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1565299585323-21d1d33679c6?auto=format&fit=crop&w=800&q=60',
  ]);
  const [activeTab, setActiveTab] = useState('Avaliações'); // Default to Avaliações

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setBanner(URL.createObjectURL(file));
      // In a real app, you'd upload this to storage and update currentUser.businessInfo
    }
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setGallery(prev => [...prev, URL.createObjectURL(file)]);
      // In a real app, you'd upload this to storage and update currentUser.businessInfo
    }
  };

  const handleRemoveFromGallery = (urlToRemove: string) => {
    setGallery(prev => prev.filter(url => url !== urlToRemove));
    // In a real app, you'd update currentUser.businessInfo
  };

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pt-6 bg-background">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-white">Perfil da Loja</h2>
      </div>

      {/* Card do Banner */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2"><Camera size={20} /> Banner da Loja</CardTitle>
          <CardDescription>Esta é a primeira imagem que os clientes veem. Use uma foto atrativa do seu estabelecimento ou principal produto.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-64 rounded-lg border-2 border-dashed border-zinc-700 bg-zinc-900 flex items-center justify-center overflow-hidden">
            {banner ? (
              <img src={banner} alt="Banner da loja" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center text-zinc-500">
                <Upload size={40} className="mx-auto" />
                <p>Nenhum banner selecionado</p>
              </div>
            )}
            <label htmlFor="banner-upload" className="absolute inset-0 cursor-pointer bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-white font-semibold">Trocar Imagem</span>
            </label>
            <Input id="banner-upload" type="file" className="hidden" accept="image/*" onChange={handleBannerUpload} />
          </div>
        </CardContent>
      </Card>

      {/* Card da Galeria */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2"><Image size={20} /> Galeria de Fotos</CardTitle>
          <CardDescription>Mostre o ambiente do seu local, seus pratos ou produtos em destaque.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {gallery.map((url, index) => (
              <div key={index} className="relative group aspect-square rounded-lg overflow-hidden">
                <img src={url} alt={`Foto da galeria ${index + 1}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="destructive" size="icon" onClick={() => handleRemoveFromGallery(url)}>
                    <Trash2 size={20} />
                  </Button>
                </div>
              </div>
            ))}
            <label htmlFor="gallery-upload" className="cursor-pointer aspect-square rounded-lg border-2 border-dashed border-zinc-700 bg-zinc-900 flex flex-col items-center justify-center text-zinc-500 hover:bg-zinc-800/80 hover:border-primary/50 transition-colors">
              <Upload size={32} />
              <span className="mt-2 text-sm">Adicionar Foto</span>
            </label>
            <Input id="gallery-upload" type="file" className="hidden" accept="image/*" onChange={handleGalleryUpload} />
          </div>
        </CardContent>
      </Card>
      
      {/* Tabs for Avaliações */}
      <div className="mt-12 border-t border-border">
        <div className="flex gap-8 mt-[-1px] overflow-x-auto hide-scrollbar">
          {['Avaliações'].map((tab) => ( // Only Avaliações tab for partner profile
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 text-sm font-medium border-t-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'border-primary text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="py-8">
          {activeTab === 'Avaliações' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.length > 0 ? (
                reviews.map(review => (
                  <div key={review.id} className="bg-zinc-900/30 border border-zinc-800 p-5 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-zinc-200">{review.customerName}</span>
                      <div className="flex items-center text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < review.rating ? 'currentColor' : 'none'} strokeWidth={1.5} />
                        ))}
                      </div>
                      <span className="text-xs text-zinc-500">({review.rating}/5)</span>
                    </div>
                    <p className="text-zinc-300 text-sm">{review.comment}</p>
                    <p className="text-xs text-zinc-500 mt-2">{review.date}</p>
                    {review.reply && (
                      <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-3 mt-3 flex items-start gap-2">
                        <MessageSquare size={16} className="text-primary mt-1" />
                        <div>
                          <p className="font-bold text-primary text-sm">Sua Resposta:</p>
                          <p className="text-zinc-300 text-sm">{review.reply}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center text-zinc-500">Nenhuma avaliação ainda.</div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="flex justify-end pt-4">
        <Button size="lg">Salvar Alterações</Button>
      </div>
    </div>
  );
};

export default PartnerProfile;