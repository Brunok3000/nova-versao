import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Truck, ShieldCheck, Star, Minus, Plus, Check } from 'lucide-react';
import { useCart } from '@contexts/CartContext';
import { formatCurrency, cn } from '@lib/utils';
import { useToast } from '@contexts/ToastContext';
import ActionButtons from '@components/shared/ActionButtons';

export default function ProductDetails() {
    const { id } = useParams();
    const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
    const { addToCart } = useCart();
    const { addToast } = useToast();

    // Estados de Seleção
    const [selectedColor, setSelectedColor] = useState<string | null>(product.colors ? product.colors[0] : null);
    const [selectedSize, setSelectedSize] = useState<string | null>(product.sizes ? product.sizes[0] : null);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        if (product.colors && !selectedColor) {
            addToast('Por favor, selecione uma cor.', 'error');
            return;
        }
        if (product.sizes && !selectedSize) {
            addToast('Por favor, selecione um tamanho.', 'error');
            return;
        }

        const detailsParts = [];
        if (selectedColor) detailsParts.push(`Cor: ${getColorName(selectedColor)}`);
        if (selectedSize) detailsParts.push(`Tam: ${selectedSize}`);

        const variantId = `${product.id}-${selectedColor || 'std'}-${selectedSize || 'std'}`;

        for (let i = 0; i < quantity; i++) {
            addToCart({
                id: variantId,
                name: product.name,
                price: product.price,
                image: product.image,
                type: 'product',
                storeName: product.store,
                details: detailsParts.join(' • ')
            });
        }
    };

    const getColorName = (hex: string) => {
        const map: Record<string, string> = {
            '#ef4444': 'Vermelho', '#3b82f6': 'Azul', '#000000': 'Preto',
            '#ffffff': 'Branco', '#52525b': 'Cinza'
        };
        return map[hex] || hex;
    };

    return (
        <div className="p-6 max-w-6xl mx-auto min-h-screen pb-24">
            <Link to="/shop" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} /> Voltar para Shopping
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 relative group">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                            Novidade
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-square rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-primary cursor-pointer transition-colors">
                                <img src={product.image} alt="Thumb" className="w-full h-full object-cover opacity-70 hover:opacity-100" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="space-y-8">
                    <div>
                        <div className="flex justify-between items-start">
                            <div>
                                {product.ownerId && (
                                    <Link to={`/profile/${product.ownerId}`} className="text-sm text-zinc-400 hover:text-white mb-1 block transition-colors">
                                        Vendido por: <span className="text-primary font-bold hover:underline">{product.store}</span>
                                    </Link>
                                )}
                                <span className="text-sm text-primary font-bold uppercase tracking-wider mb-2 block">{product.category}</span>
                            </div>
                            <ActionButtons
                                item={{
                                    id: product.id,
                                    name: product.name,
                                    image: product.image,
                                    type: 'product'
                                }}
                                variant="solid"
                            />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{product.name}</h1>
                        <div className="flex items-center gap-2 text-sm">
                            <div className="flex text-yellow-500">
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                            </div>
                            <span className="text-zinc-500">(42 avaliações)</span>
                        </div>
                    </div>

                    <div className="flex items-end gap-4 pb-6 border-b border-zinc-800">
                        <span className="text-4xl font-bold text-white">{formatCurrency(product.price)}</span>
                        <div className="flex flex-col">
                            <span className="text-zinc-500 text-sm line-through">{formatCurrency(product.price * 1.2)}</span>
                            <span className="text-emerald-500 text-xs font-bold">Economize 20%</span>
                        </div>
                    </div>

                    {/* Descrição */}
                    <p className="text-zinc-400 leading-relaxed">
                        {product.description || "Um produto incrível selecionado especialmente para você com a qualidade garantida pelos nossos parceiros."}
                    </p>

                    {/* Seletores */}
                    <div className="space-y-6">
                        {/* Cores */}
                        {product.colors && (
                            <div className="space-y-3">
                                <span className="text-sm font-medium text-zinc-300">Cor: <span className="text-zinc-500">{selectedColor ? getColorName(selectedColor) : 'Selecione'}</span></span>
                                <div className="flex gap-3">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={cn(
                                                "w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all",
                                                selectedColor === color ? "border-primary scale-110" : "border-transparent hover:scale-105"
                                            )}
                                            style={{ backgroundColor: color }}
                                        >
                                            {selectedColor === color && (
                                                <Check size={16} className={color === '#ffffff' ? 'text-black' : 'text-white'} />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Tamanhos */}
                        {product.sizes && (
                            <div className="space-y-3">
                                <span className="text-sm font-medium text-zinc-300">Tamanho: <span className="text-zinc-500">{selectedSize || 'Selecione'}</span></span>
                                <div className="flex flex-wrap gap-3">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={cn(
                                                "min-w-[3rem] h-10 px-3 rounded-lg border text-sm font-bold transition-all flex items-center justify-center",
                                                selectedSize === size
                                                    ? "bg-white text-black border-white"
                                                    : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500"
                                            )}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantidade */}
                        <div className="space-y-3">
                            <span className="text-sm font-medium text-zinc-300">Quantidade</span>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-3 bg-zinc-900 rounded-xl p-1.5 border border-zinc-800 w-fit">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-zinc-800 text-zinc-400 transition-colors"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-zinc-800 text-white transition-colors"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                                <span className="text-xs text-zinc-500">
                                    {quantity > 1 ? `${quantity} itens` : '1 item'} selecionado
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Botão de Ação */}
                    <div className="pt-6 border-t border-zinc-800 flex gap-4">
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98]"
                        >
                            <ShoppingBag size={20} />
                            Adicionar ao Carrinho • {formatCurrency(product.price * quantity)}
                        </button>
                    </div>

                    <div className="flex items-center justify-center gap-6 text-xs text-zinc-500">
                        <span className="flex items-center gap-1"><Truck size={14} /> Frete Grátis</span>
                        <span className="flex items-center gap-1"><ShieldCheck size={14} /> Garantia de 30 dias</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
