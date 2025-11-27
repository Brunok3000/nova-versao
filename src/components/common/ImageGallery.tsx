import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs, Zoom } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/zoom';

interface ImageGalleryProps {
    images: string[];
    alt?: string;
}

export default function ImageGallery({ images, alt = 'Imagem' }: ImageGalleryProps) {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) {
        return (
            <div className="w-full h-96 bg-zinc-900 rounded-2xl flex items-center justify-center">
                <p className="text-zinc-500">Nenhuma imagem disponível</p>
            </div>
        );
    }

    // Se houver apenas uma imagem, mostrar de forma simples
    if (images.length === 1) {
        return (
            <div
                className="w-full h-96 rounded-2xl overflow-hidden cursor-pointer group relative"
                onClick={() => setIsLightboxOpen(true)}
            >
                <img
                    src={images[0]}
                    alt={alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={48} />
                </div>

                {/* Lightbox para imagem única */}
                <AnimatePresence>
                    {isLightboxOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
                            onClick={() => setIsLightboxOpen(false)}
                        >
                            <button
                                onClick={() => setIsLightboxOpen(false)}
                                className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                            >
                                <X size={24} className="text-white" />
                            </button>
                            <img
                                src={images[0]}
                                alt={alt}
                                className="max-w-full max-h-full object-contain"
                                onClick={(e) => e.stopPropagation()}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

    return (
        <>
            {/* Galeria Principal */}
            <div className="space-y-4">
                {/* Swiper Principal */}
                <Swiper
                    style={{
                        '--swiper-navigation-color': '#fff',
                        '--swiper-pagination-color': '#fff',
                    } as React.CSSProperties}
                    spaceBetween={10}
                    navigation={{
                        prevEl: '.swiper-button-prev-custom',
                        nextEl: '.swiper-button-next-custom',
                    }}
                    thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                    modules={[FreeMode, Navigation, Thumbs, Zoom]}
                    zoom={true}
                    className="w-full h-96 rounded-2xl overflow-hidden group"
                    onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
                >
                    {images.map((image, index) => (
                        <SwiperSlide key={index}>
                            <div
                                className="swiper-zoom-container cursor-pointer"
                                onClick={() => setIsLightboxOpen(true)}
                            >
                                <img
                                    src={image}
                                    alt={`${alt} ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </SwiperSlide>
                    ))}

                    {/* Botões de Navegação Customizados */}
                    <button className="swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-all opacity-0 group-hover:opacity-100">
                        <ChevronLeft size={24} className="text-white" />
                    </button>
                    <button className="swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-all opacity-0 group-hover:opacity-100">
                        <ChevronRight size={24} className="text-white" />
                    </button>

                    {/* Contador de Imagens */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 bg-black/70 rounded-full text-white text-sm font-medium">
                        {currentIndex + 1} / {images.length}
                    </div>
                </Swiper>

                {/* Thumbnails */}
                {images.length > 1 && (
                    <Swiper
                        onSwiper={setThumbsSwiper}
                        spaceBetween={10}
                        slidesPerView={4}
                        freeMode={true}
                        watchSlidesProgress={true}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className="h-24"
                        breakpoints={{
                            640: { slidesPerView: 5 },
                            768: { slidesPerView: 6 },
                            1024: { slidesPerView: 7 },
                        }}
                    >
                        {images.map((image, index) => (
                            <SwiperSlide key={index}>
                                <div className="h-24 rounded-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary transition-colors">
                                    <img
                                        src={image}
                                        alt={`Thumbnail ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {isLightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
                        onClick={() => setIsLightboxOpen(false)}
                    >
                        {/* Botão Fechar */}
                        <button
                            onClick={() => setIsLightboxOpen(false)}
                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-20"
                        >
                            <X size={24} className="text-white" />
                        </button>

                        {/* Contador */}
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/70 rounded-full text-white text-sm font-medium z-20">
                            {currentIndex + 1} / {images.length}
                        </div>

                        {/* Swiper Lightbox */}
                        <Swiper
                            initialSlide={currentIndex}
                            spaceBetween={10}
                            navigation={{
                                prevEl: '.lightbox-button-prev',
                                nextEl: '.lightbox-button-next',
                            }}
                            modules={[Navigation, Zoom]}
                            zoom={true}
                            className="w-full h-full"
                            onClick={(e) => e.stopPropagation()}
                            onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
                        >
                            {images.map((image, index) => (
                                <SwiperSlide key={index}>
                                    <div className="swiper-zoom-container flex items-center justify-center h-full">
                                        <img
                                            src={image}
                                            alt={`${alt} ${index + 1}`}
                                            className="max-w-full max-h-full object-contain"
                                        />
                                    </div>
                                </SwiperSlide>
                            ))}

                            {/* Navegação Lightbox */}
                            <button className="lightbox-button-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 p-4 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
                                <ChevronLeft size={32} className="text-white" />
                            </button>
                            <button className="lightbox-button-next absolute right-4 top-1/2 -translate-y-1/2 z-10 p-4 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
                                <ChevronRight size={32} className="text-white" />
                            </button>
                        </Swiper>

                        {/* Dica de Zoom */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/70 rounded-full text-white text-xs z-20 flex items-center gap-2">
                            <ZoomIn size={16} />
                            <span>Clique duplo para zoom</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
