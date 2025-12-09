import React from 'react';
import { X, MessageCircle } from 'lucide-react';
import { Product } from '../types';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_PREFIX } from '../constants';

interface ProductDetailsModalProps {
    product: Product;
    onClose: () => void;
}

const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ product, onClose }) => {
    const { title, description, price, imageUrl, affiliateLink } = product;

    // Handle Escape key to close modal
    React.useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const handleWhatsAppClick = () => {
        const message = encodeURIComponent(`${WHATSAPP_MESSAGE_PREFIX} ${title}`);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
        window.open(url, '_blank');
    };

    const handleBuyClick = () => {
        if (affiliateLink && affiliateLink !== '#') {
            window.open(affiliateLink, '_blank');
        } else {
            handleWhatsAppClick();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-4xl overflow-hidden rounded-[32px] bg-[#1d1d1f] shadow-2xl ring-1 ring-white/10 animate-fade-in-up">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-all hover:bg-black/70 active:scale-95"
                    aria-label="Fechar"
                >
                    <X size={20} />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Image Section */}
                    <div className="relative aspect-square md:aspect-auto h-full w-full bg-white/5">
                        <img
                            src={imageUrl}
                            alt={title}
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f] via-transparent to-transparent opacity-50 md:hidden" />
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col justify-center p-8 md:p-12">
                        <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>

                        <div className="mb-8">
                            <span className="text-3xl font-semibold text-white">
                                {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(price)}
                            </span>
                        </div>

                        <p className="mb-8 text-lg leading-relaxed text-gray-400">
                            {description}
                        </p>

                        <div className="flex flex-col gap-4 sm:flex-row">
                            <button
                                onClick={handleBuyClick}
                                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0071e3] px-8 py-4 text-base font-medium text-white transition-all hover:bg-[#0077ED] active:scale-95 shadow-lg shadow-blue-500/30"
                            >
                                Comprar Agora
                            </button>

                            <button
                                onClick={handleWhatsAppClick}
                                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#2c2c2e] px-8 py-4 text-base font-medium text-white transition-all hover:bg-[#3a3a3c] active:scale-95"
                            >
                                <MessageCircle size={20} className="text-green-500" />
                                Falar no WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsModal;
