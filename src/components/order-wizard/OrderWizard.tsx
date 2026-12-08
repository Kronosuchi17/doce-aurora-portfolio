import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Check, 
  Layers, 
  Calendar, 
  CreditCard, 
  Eye, 
  ArrowLeft 
} from 'lucide-react';
import { 
  OrderCategory, 
  ChefCombination, 
  CustomCakeOrder, 
  CustomerProfile 
} from '../../types';
import { 
  CAKE_CATEGORIES, 
  CAKE_SIZES, 
  DOUGH_OPTIONS, 
  FILLING_OPTIONS, 
  FROSTING_OPTIONS, 
  TOPPING_OPTIONS, 
  DECORATION_PALETTES 
} from '../../data/mockData';

import { VisualCakePreview } from './VisualCakePreview';
import { Step1Occasion } from './Step1Occasion';
import { Step2SizeAndGuests } from './Step2SizeAndGuests';
import { Step3Flavors } from './Step3Flavors';
import { Step4Customization } from './Step4Customization';
import { Step5Schedule } from './Step5Schedule';
import { Step6Review } from './Step6Review';
import { Step7Payment } from './Step7Payment';

interface OrderWizardProps {
  customer: CustomerProfile;
  onOrderCreated: (newOrder: CustomCakeOrder) => void;
  onGoToTracking: (order: CustomCakeOrder) => void;
  onCancel: () => void;
  initialCategory?: OrderCategory;
  initialChefCombo?: ChefCombination;
  isLoggedIn?: boolean;
  onLoginOrRegister?: (profile: CustomerProfile) => void;
  onOpenLoginModal?: () => void;
}

export const OrderWizard: React.FC<OrderWizardProps> = ({
  customer,
  onOrderCreated,
  onGoToTracking,
  onCancel,
  initialCategory = 'aniversario',
  initialChefCombo,
  isLoggedIn = false,
  onLoginOrRegister,
  onOpenLoginModal
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showMobilePreview, setShowMobilePreview] = useState<boolean>(false);

  // Wizard state values
  const [category, setCategory] = useState<OrderCategory>(initialCategory);
  const [sizeId, setSizeId] = useState<string>('torta_media');
  const [shape, setShape] = useState<'redonda' | 'quadrada' | 'naked'>('redonda');
  const [doughId, setDoughId] = useState<string>('baunilha_bourbon');
  const [fillingIds, setFillingIds] = useState<string[]>(['pistache_trufado', 'frutas_vermelhas']);
  const [frostingId, setFrostingId] = useState<string>('buttercream_aveludado');
  const [paletteId, setPaletteId] = useState<string>('rose_champagne');
  const [toppings, setToppings] = useState<string[]>(['macarons', 'folhas_ouro']);
  
  // Custom text & media
  const [topperText, setTopperText] = useState<string>('');
  const [customMessageCard, setCustomMessageCard] = useState<string>('Com todo o carinho para celebrar este momento!');
  const [dietaryNotes, setDietaryNotes] = useState<string>('');
  const [referenceImages, setReferenceImages] = useState<string[]>([]);
  
  // Logistics
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [scheduledDate, setScheduledDate] = useState<string>('2026-08-27');
  const [scheduledTimeSlot, setScheduledTimeSlot] = useState<string>('16:00 - 18:30');
  const [deliveryAddress, setDeliveryAddress] = useState(customer.defaultAddress);
  
  // Pricing & Payment
  const [discount, setDiscount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'store_pickup'>('pix');

  // Load initial combo if passed
  React.useEffect(() => {
    if (initialChefCombo) {
      setCategory(initialChefCombo.category);
      setDoughId(initialChefCombo.doughId);
      setFillingIds(initialChefCombo.fillingIds);
      setFrostingId(initialChefCombo.frostingId);
      setPaletteId(initialChefCombo.paletteId);
      setToppings(initialChefCombo.toppings);
    }
  }, [initialChefCombo]);

  // Max fillings depends on size
  const selectedSizeObj = CAKE_SIZES.find(s => s.id === sizeId) || CAKE_SIZES[1];
  const maxFillings = (selectedSizeObj.tiers && selectedSizeObj.tiers >= 2) ? 3 : 2;

  // Price calculation
  const baseSizePrice = selectedSizeObj.basePrice || 195;
  const selectedDoughObj = DOUGH_OPTIONS.find(d => d.id === doughId);
  const doughPrice = selectedDoughObj?.extraPrice || 0;
  
  const fillingsPrice = fillingIds.reduce((acc, fId) => {
    const item = FILLING_OPTIONS.find(f => f.id === fId);
    return acc + (item?.extraPrice || 0);
  }, 0);

  const selectedFrostingObj = FROSTING_OPTIONS.find(f => f.id === frostingId);
  const frostingPrice = selectedFrostingObj?.extraPrice || 0;

  const toppingsPrice = toppings.reduce((acc, tId) => {
    const item = TOPPING_OPTIONS.find(t => t.id === tId);
    return acc + (item?.price || 0);
  }, 0);

  const deliveryFee = deliveryType === 'delivery' ? 18 : 0;
  const subtotal = baseSizePrice + doughPrice + fillingsPrice + frostingPrice + toppingsPrice;
  const total = Math.max(0, subtotal + deliveryFee - discount);

  // Stepper helper navigation
  const steps = [
    { number: 1, title: 'Ocasião', icon: Sparkles },
    { number: 2, title: 'Tamanho', icon: Layers },
    { number: 3, title: 'Sabores', icon: Sparkles },
    { number: 4, title: 'Arte', icon: Sparkles },
    { number: 5, title: 'Entrega', icon: Calendar },
    { number: 6, title: 'Revisão', icon: Check },
    { number: 7, title: 'Pagamento', icon: CreditCard }
  ];

  const handleNextStep = () => {
    if (currentStep < 7) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectChefCombo = (combo: ChefCombination) => {
    setCategory(combo.category);
    setDoughId(combo.doughId);
    setFillingIds(combo.fillingIds);
    setFrostingId(combo.frostingId);
    setPaletteId(combo.paletteId);
    setToppings(combo.toppings);
    // Advance to Step 2
    setCurrentStep(2);
  };

  const handleToggleFilling = (fId: string) => {
    if (fillingIds.includes(fId)) {
      setFillingIds(fillingIds.filter(id => id !== fId));
    } else {
      if (fillingIds.length < maxFillings) {
        setFillingIds([...fillingIds, fId]);
      }
    }
  };

  const handleToggleTopping = (tId: string) => {
    if (toppings.includes(tId)) {
      setToppings(toppings.filter(id => id !== tId));
    } else {
      setToppings([...toppings, tId]);
    }
  };

  const handleApplyCoupon = (code: string): boolean => {
    const cleaned = code.trim().toUpperCase();
    if (cleaned === 'BEMVINDO10') {
      setDiscount(Math.round(subtotal * 0.1));
      return true;
    }
    if (cleaned === 'CHEF20') {
      setDiscount(20);
      return true;
    }
    if (cleaned === 'VIPCLUB') {
      setDiscount(35);
      return true;
    }
    return false;
  };

  const handleConfirmOrder = (): CustomCakeOrder => {
    const newOrder: CustomCakeOrder = {
      id: `TOR-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      customerName: customer.name,
      customerPhone: customer.phone,
      customerEmail: customer.email,
      category,
      occasionDetails: `${topperText || 'Celebração Especial'} (${selectedSizeObj.name})`,
      sizeId,
      shape,
      doughId,
      fillingIds,
      frostingId,
      paletteId,
      toppings,
      topperText,
      customMessageCard,
      dietaryNotes,
      referenceImages,
      deliveryType,
      deliveryAddress: deliveryType === 'delivery' ? deliveryAddress : undefined,
      scheduledDate,
      scheduledTimeSlot,
      subtotal,
      discount,
      deliveryFee,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === 'store_pickup' ? 'pending' : 'paid',
      status: 'confirmado',
      statusHistory: [
        {
          status: 'confirmado',
          timestamp: 'Agora mesmo',
          note: 'Pedido recebido com sucesso no sistema do Tortas Doce Aurora.'
        }
      ],
      confectionerNotes: `Massa ${selectedDoughObj?.name}, recheada com ${fillingIds.length} camadas especiais.`,
      confectionPhoto: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&auto=format&fit=crop&q=80',
      deliveryEtaMinutes: 60
    };

    onOrderCreated(newOrder);
    return newOrder;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Breadcrumb & Cancel button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A4A41] hover:text-[#522923] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao Painel</span>
        </button>

        {/* Mobile Toggle Live Preview Button */}
        <button
          onClick={() => setShowMobilePreview(!showMobilePreview)}
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF0ED] text-xs font-semibold text-[#8A4A41] border border-[#EACEC8] cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{showMobilePreview ? 'Ocultar Prévia 3D' : 'Ver Prévia da Torta'}</span>
        </button>
      </div>

      {/* Stepper Wizard Indicator Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD8] shadow-xs">
        <div className="flex items-center justify-between overflow-x-auto pb-1 sm:pb-0 gap-2">
          {steps.map((step, idx) => {
            const isCompleted = currentStep > step.number;
            const isCurrent = currentStep === step.number;

            return (
              <React.Fragment key={step.number}>
                <button
                  onClick={() => {
                    if (step.number < currentStep) setCurrentStep(step.number);
                  }}
                  disabled={step.number > currentStep}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isCurrent
                      ? 'bg-[#522923] text-white shadow-sm ring-2 ring-[#522923]/20'
                      : isCompleted
                        ? 'bg-[#FAF0ED] text-[#8A4A41] hover:bg-[#F5E2DD] cursor-pointer'
                        : 'text-[#A08E84] opacity-60 cursor-not-allowed'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isCurrent 
                      ? 'bg-[#C88A84] text-white' 
                      : isCompleted 
                        ? 'bg-[#8A4A41] text-white' 
                        : 'bg-[#EAE1D7] text-[#5C4D46]'
                  }`}>
                    {isCompleted ? <Check className="w-3 h-3" /> : step.number}
                  </span>
                  <span className="hidden sm:inline">{step.title}</span>
                </button>

                {idx < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 min-w-3 sm:min-w-6 rounded-full ${
                    currentStep > step.number ? 'bg-[#C88A84]' : 'bg-[#EAE1D7]'
                  }`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid: Left = Steps Forms / Right = Live 3D Cake Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: ACTIVE STEP FORM (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Step Content */}
          <div className="bg-transparent min-h-[420px]">
            {currentStep === 1 && (
              <Step1Occasion
                selectedCategory={category}
                onSelectCategory={(cat) => {
                  setCategory(cat);
                  setTimeout(() => handleNextStep(), 300);
                }}
                onSelectChefCombo={handleSelectChefCombo}
              />
            )}

            {currentStep === 2 && (
              <Step2SizeAndGuests
                selectedSizeId={sizeId}
                selectedShape={shape}
                onSelectSize={setSizeId}
                onSelectShape={setShape}
              />
            )}

            {currentStep === 3 && (
              <Step3Flavors
                selectedDoughId={doughId}
                selectedFillingIds={fillingIds}
                selectedFrostingId={frostingId}
                maxFillings={maxFillings}
                onSelectDough={setDoughId}
                onToggleFilling={handleToggleFilling}
                onSelectFrosting={setFrostingId}
              />
            )}

            {currentStep === 4 && (
              <Step4Customization
                paletteId={paletteId}
                topperText={topperText}
                customMessageCard={customMessageCard}
                dietaryNotes={dietaryNotes}
                referenceImages={referenceImages}
                selectedToppings={toppings}
                onSelectPalette={setPaletteId}
                onChangeTopperText={setTopperText}
                onChangeCustomMessageCard={setCustomMessageCard}
                onChangeDietaryNotes={setDietaryNotes}
                onAddReferenceImage={(img) => setReferenceImages([...referenceImages, img])}
                onRemoveReferenceImage={(idx) => setReferenceImages(referenceImages.filter((_, i) => i !== idx))}
                onToggleTopping={handleToggleTopping}
              />
            )}

            {currentStep === 5 && (
              <Step5Schedule
                deliveryType={deliveryType}
                scheduledDate={scheduledDate}
                scheduledTimeSlot={scheduledTimeSlot}
                deliveryAddress={deliveryAddress}
                customer={customer}
                onSelectDeliveryType={setDeliveryType}
                onSelectDate={setScheduledDate}
                onSelectTimeSlot={setScheduledTimeSlot}
                onChangeAddress={setDeliveryAddress}
              />
            )}

            {currentStep === 6 && (
              <Step6Review
                category={category}
                sizeId={sizeId}
                shape={shape}
                doughId={doughId}
                fillingIds={fillingIds}
                frostingId={frostingId}
                paletteId={paletteId}
                toppings={toppings}
                topperText={topperText}
                customMessageCard={customMessageCard}
                dietaryNotes={dietaryNotes}
                deliveryType={deliveryType}
                scheduledDate={scheduledDate}
                scheduledTimeSlot={scheduledTimeSlot}
                deliveryAddress={deliveryAddress}
                subtotal={subtotal}
                discount={discount}
                deliveryFee={deliveryFee}
                total={total}
                onApplyCoupon={handleApplyCoupon}
                onJumpToStep={(step) => setCurrentStep(step)}
              />
            )}

            {currentStep === 7 && (
              <Step7Payment
                total={total}
                paymentMethod={paymentMethod}
                onSelectPaymentMethod={setPaymentMethod}
                onConfirmOrder={handleConfirmOrder}
                onGoToTracking={onGoToTracking}
                customer={customer}
                isLoggedIn={isLoggedIn}
                onLoginOrRegister={(profile) => {
                  if (onLoginOrRegister) onLoginOrRegister(profile);
                }}
                onOpenLoginModal={onOpenLoginModal}
              />
            )}
          </div>

          {/* Stepper Navigation Buttons */}
          {currentStep < 7 && (
            <div className="pt-6 border-t border-[#E8DFD8] flex items-center justify-between">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-2.5 rounded-full border border-[#D9C8BC] hover:bg-white text-xs sm:text-sm font-semibold text-[#522923] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Voltar Etapa</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNextStep}
                className="px-6 py-3 rounded-full bg-[#522923] hover:bg-[#3E1D19] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer group animate-pulse-subtle"
              >
                <span>Avançar: {steps[currentStep]?.title || 'Próximo'}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: LIVE VISUAL CAKE PREVIEW (5 cols, sticky) */}
        <div className={`lg:col-span-5 ${showMobilePreview ? 'block' : 'hidden lg:block'} lg:sticky lg:top-24 space-y-4`}>
          <VisualCakePreview
            category={category}
            sizeId={sizeId}
            shape={shape}
            doughId={doughId}
            fillingIds={fillingIds}
            frostingId={frostingId}
            paletteId={paletteId}
            toppings={toppings}
            topperText={topperText}
            totalPrice={total}
          />
        </div>

      </div>

    </div>
  );
};
