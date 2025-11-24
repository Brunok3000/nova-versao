import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#faf1ed] text-gray-600 pt-12 pb-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-sm">
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Sobre o TripAdvisor</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Sobre nós</a></li>
              <li><a href="#" className="hover:underline">Imprensa</a></li>
              <li><a href="#" className="hover:underline">Recursos e políticas</a></li>
              <li><a href="#" className="hover:underline">Carreiras</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Escreva uma avaliação</a></li>
              <li><a href="#" className="hover:underline">Adicionar um local</a></li>
              <li><a href="#" className="hover:underline">Inscreva-se</a></li>
              <li><a href="#" className="hover:underline">Travellers' Choice</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4">Faça negócios conosco</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Proprietários</a></li>
              <li><a href="#" className="hover:underline">Business Advantage</a></li>
              <li><a href="#" className="hover:underline">Acesso a conteúdo patrocinado</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4">Baixe o aplicativo</h4>
            <p className="mb-4">Disponível para iOS e Android.</p>
            <div className="flex gap-2">
                <div className="w-32 h-10 bg-black rounded text-white flex items-center justify-center text-xs">App Store</div>
                <div className="w-32 h-10 bg-black rounded text-white flex items-center justify-center text-xs">Google Play</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-10 h-10 bg-[#00aa6c] rounded-full flex items-center justify-center flex-shrink-0">
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
            </div>
            <div className="text-xs">
                <p>&copy; 2025 TripAdvisor LLC. Todos os direitos reservados.</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 font-bold text-gray-800">
                    <a href="#">Termos de uso</a>
                    <a href="#">Política de privacidade e cookies</a>
                    <a href="#">Consentimento de cookies</a>
                    <a href="#">Mapa do site</a>
                    <a href="#">Como o site funciona</a>
                </div>
                <p className="mt-2">Esta é a versão do nosso site para quem mora no Brasil.</p>
            </div>
        </div>
      </div>
    </footer>
  );
}
