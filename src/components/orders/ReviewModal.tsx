import React, { useState } from 'react';
import { X, Star, Sparkles, Check, Heart, Camera } from 'lucide-react';
import { CustomCakeOrder, OrderReview } from '../../types';

interface ReviewModalProps {
  order: CustomCakeOrder;
  onClose: () => void;
  onSubmitReview: (orderId: string, review: OrderReview) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  order,
  onClose,
  onSubmitReview
}) => {
  const [ratingFlavor, setRatingFlavor] = useState<number>(5);
  const [ratingDesign, setRatingDesign] = useState<number>(5);
  const [ratingDelivery, setRatingDelivery] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [celebrationPhoto, setCelebrationPhoto] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: OrderReview = {
      ratingFlavor,
      ratingDesign,
      ratingDelivery,
      comment: comment || 'Torta impecável! Superou todas as nossas expectativas em sabor e apresentação visual.',
      celebrationPhotoUrl: celebrationPhoto || undefined,
      createdAt: new Date().toISOString()
    };
    onSubmitReview(order.id, newReview);
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1400);
  };

  const renderStarInput = (val: number, setVal: (v: number) => void, label: string) => {
    return (
      <div className="flex items-center justify-between py-2 border-b border-[#F2ECE4]">
        <span className="text-xs font-medium text-[#4A3B34]">{label}</span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setVal(star)}
              className="p-1 text-[#D4AF37] hover:scale-110 transition-transform cursor-pointer"
            >
              <Star className={`w-5 h-5 ${star <= val ? 'fill-current' : 'text-[#D9C8BC]'}`} />
            </button>
          ))}
        </div>
      </div>
    );
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 text-center max-w-md w-full shadow-2xl border border-[#E8DFD8] space-y-4 animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8 fill-current" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#2C211B]">
            Obrigado pelo seu carinho!
          </h3>
          <p className="text-xs text-[#73635A]">
            Sua avaliação foi registrada e você ganhou <strong>+50 pontos Gourmet Club</strong> por compartilhar sua experiência.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-[#E8DFD8] overflow-hidden my-auto">
        
        {/* Header */}
        <div className="bg-[#FAF7F2] p-5 border-b border-[#E8DFD8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C88A84]" />
            <h3 className="font-serif font-bold text-lg text-[#2C211B]">
              Avaliar Pedido #{order.id}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8C7A70] hover:bg-[#EFE6DC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          <p className="text-xs text-[#73635A]">
            Conte para a Chef Aurora e nossa equipe como foi a experiência da torta <strong>{order.occasionDetails}</strong>.
          </p>

          <div className="space-y-1">
            {renderStarInput(ratingFlavor, setRatingFlavor, '🍰 Sabor & Textura')}
            {renderStarInput(ratingDesign, setRatingDesign, '🎨 Apresentação Visual & Acabamento')}
            {renderStarInput(ratingDelivery, setRatingDelivery, '🚚 Pontualidade & Cuidado na Entrega')}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5C4D46] uppercase tracking-wider mb-1.5">
              Seu Depoimento
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Descreva o que mais gostou (ex: combinação dos recheios, reação dos convidados)..."
              className="w-full p-3 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
          >
            Enviar Avaliação & Ganhar Pontos
          </button>
        </form>

      </div>
    </div>
  );
};
