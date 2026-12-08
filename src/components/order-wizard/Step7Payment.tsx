import React, { useState, useEffect } from 'react';
import { 
  Check, 
  QrCode, 
  CreditCard, 
  Store, 
  Copy, 
  ShieldCheck, 
  Sparkles, 
  Calendar, 
  Clock, 
  Download, 
  ExternalLink,
  ChevronRight,
  User,
  Mail,
  Phone,
  Lock,
  LogIn,
  Crown,
  AlertCircle,
  Building2,
  Share2
} from 'lucide-react';
import { CustomCakeOrder, CustomerProfile } from '../../types';
import { CURRENT_CUSTOMER } from '../../data/mockData';
import { 
  ATELIE_PIX_CONFIG, 
  generatePixPayload, 
  getPixQrCodeUrl, 
  generateWhatsAppProofUrl 
} from '../../utils/pixUtils';

interface Step7PaymentProps {
  total: number;
  paymentMethod: 'pix' | 'credit_card' | 'store_pickup';
  onSelectPaymentMethod: (method: 'pix' | 'credit_card' | 'store_pickup') => void;
  onConfirmOrder: () => CustomCakeOrder;
  onGoToTracking: (order: CustomCakeOrder) => void;
  customer: CustomerProfile;
  isLoggedIn?: boolean;
  onLoginOrRegister: (profile: CustomerProfile) => void;
  onOpenLoginModal?: () => void;
}

export const Step7Payment: React.FC<Step7PaymentProps> = ({
  total,
  paymentMethod,
  onSelectPaymentMethod,
  onConfirmOrder,
  onGoToTracking,
  customer,
  isLoggedIn = false,
  onLoginOrRegister,
  onOpenLoginModal
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<CustomCakeOrder | null>(null);
  const [copiedPix, setCopiedPix] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  
  // Guest identification inline form state
  const [identName, setIdentName] = useState(customer.name && customer.name !== 'Visitante' ? customer.name : '');
  const [identEmail, setIdentEmail] = useState(customer.email || '');
  const [identPhone, setIdentPhone] = useState(customer.phone || '');
  const [identError, setIdentError] = useState('');

  // Card form state
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8842');
  const [cardName, setCardName] = useState(customer.name && customer.name !== 'Visitante' ? customer.name.toUpperCase() : 'CLIENTE DOCE AURORA');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('492');
  const [installments, setInstallments] = useState('1');

  useEffect(() => {
    if (customer.name && customer.name !== 'Visitante') {
      setCardName(customer.name.toUpperCase());
    }
  }, [customer.name]);

  const pixCode = generatePixPayload(total);
  const qrCodeUrl = getPixQrCodeUrl(pixCode, 260);

  const handleCopyPix = () => {
    navigator.clipboard?.writeText(pixCode);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
  };

  const handleCopyKeyOnly = () => {
    navigator.clipboard?.writeText(ATELIE_PIX_CONFIG.key);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2500);
  };

  const handleQuickIdentify = () => {
    setIdentError('');
    if (!identName.trim()) {
      setIdentError('Por favor, informe seu nome para identificação do pedido.');
      return false;
    }
    if (!identEmail.trim() || !identEmail.includes('@')) {
      setIdentError('Por favor, informe um e-mail válido para envio do comprovante.');
      return false;
    }
    if (!identPhone.trim()) {
      setIdentError('Por favor, informe seu telefone com WhatsApp para avisos da entrega.');
      return false;
    }

    const newProfile: CustomerProfile = {
      ...customer,
      id: customer.id && customer.id !== 'guest' ? customer.id : `cust-${Date.now()}`,
      name: identName.trim(),
      email: identEmail.trim(),
      phone: identPhone.trim(),
      points: customer.points || 100
    };

    onLoginOrRegister(newProfile);
    return true;
  };

  const handleFinalize = () => {
    // Check mandatory identification / login before confirming payment
    if (!isLoggedIn) {
      const valid = handleQuickIdentify();
      if (!valid) return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const order = onConfirmOrder();
      setConfirmedOrder(order);
      setIsProcessing(false);
    }, 1200);
  };

  if (confirmedOrder) {
    return (
      <div className="text-center py-6 sm:py-10 space-y-6 max-w-xl mx-auto animate-in zoom-in-95 duration-300">
        
        {/* Celebration Header Icon */}
        <div className="relative inline-block">
          <div className="w-20 h-20 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center mx-auto shadow-lg ring-8 ring-[#FAF0ED]/50">
            <Sparkles className="w-10 h-10 text-[#C88A84]" />
          </div>
          <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#522923] text-white flex items-center justify-center font-bold">
            <Check className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8A4A41] bg-[#FAF0ED] px-3 py-1 rounded-full">
            Pedido Confirmado com Sucesso
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C211B]">
            Merci beaucoup, {confirmedOrder.customerName.split(' ')[0]}!
          </h2>
          <p className="text-sm text-[#73635A] max-w-md mx-auto">
            Sua encomenda foi enviada diretamente para a bancada da Chef Aurora no nosso ateliê.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DFD8] shadow-md text-left space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#F2ECE4]">
            <div>
              <span className="text-[11px] text-[#8C7A70] block">Código da Encomenda</span>
              <span className="font-serif text-xl font-bold text-[#522923]">
                #{confirmedOrder.id}
              </span>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EBF7E9] text-[#2F6B1C] border border-[#D0ECC7]">
              {confirmedOrder.paymentMethod === 'store_pickup' ? 'Reservado' : 'Pago & Agendado'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs text-[#4A3B34]">
            <div>
              <span className="text-[#8C7A70] block">Cliente:</span>
              <span className="font-semibold">{confirmedOrder.customerName}</span>
            </div>
            <div>
              <span className="text-[#8C7A70] block">WhatsApp:</span>
              <span className="font-semibold">{confirmedOrder.customerPhone}</span>
            </div>
            <div>
              <span className="text-[#8C7A70] block">Data Selecionada:</span>
              <span className="font-semibold">
                {new Date(confirmedOrder.scheduledDate + 'T12:00:00').toLocaleDateString('pt-BR', { dateStyle: 'medium' })}
              </span>
            </div>
            <div>
              <span className="text-[#8C7A70] block">Horário Previsto:</span>
              <span className="font-semibold">{confirmedOrder.scheduledTimeSlot}</span>
            </div>
            <div>
              <span className="text-[#8C7A70] block">Modalidade:</span>
              <span className="font-semibold">
                {confirmedOrder.deliveryType === 'delivery' ? 'Entrega Climatizada' : 'Retirada no Ateliê'}
              </span>
            </div>
            <div>
              <span className="text-[#8C7A70] block">Valor Total:</span>
              <span className="font-bold text-[#522923]">
                R$ {confirmedOrder.total.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-[#F2ECE4] text-[11px] text-[#8C7A70] flex items-center justify-between">
            <span>Enviamos a confirmação para {confirmedOrder.customerEmail}</span>
            <ShieldCheck className="w-4 h-4 text-[#3E7B27]" />
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={generateWhatsAppProofUrl(confirmedOrder.id, confirmedOrder.customerName, confirmedOrder.total, confirmedOrder.scheduledDate)}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Enviar Comprovante no WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onGoToTracking(confirmedOrder)}
            className="flex-1 py-3 px-4 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <span>Acompanhar Produção</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="py-3 px-4 rounded-xl border border-[#D9C8BC] hover:bg-white text-xs font-semibold text-[#522923] flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Imprimir</span>
          </button>
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Intro */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <span className="w-5 h-5 rounded-full bg-[#F4EBE8] flex items-center justify-center font-bold text-[#8A4A41]">7</span>
          <span>Etapa 7 de 7</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C211B]">
          Identificação & Pagamento
        </h2>
        <p className="text-sm text-[#73635A] mt-1">
          Ambiente seguro e criptografado. O PIX é creditado diretamente na conta oficial do Ateliê Doce Aurora (Banco Exemplo).
        </p>
      </div>

      {/* PIX Direct Notification Notice */}
      <div className="p-4 rounded-2xl bg-[#F4EBE8] border border-[#EACEC8] text-xs text-[#522923] flex items-start gap-3 shadow-xs">
        <Building2 className="w-5 h-5 text-[#8A4A41] shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <h4 className="font-bold text-sm text-[#522923]">Dados Oficiais para Depósito / PIX</h4>
          <p className="text-[11px] text-[#73635A]">
            <strong>Favorecida:</strong> Ateliê Doce Aurora Ltda • <strong>Banco:</strong> Banco Exemplo • <strong>Chave:</strong> {ATELIE_PIX_CONFIG.key}
          </p>
        </div>
      </div>

      {/* 1. Identification Section (Mandatory on checkout) */}
      {!isLoggedIn ? (
        <div className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-[#8A4A41]/30 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#F2ECE4]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#2C211B]">
                  Identificação do Cliente <span className="text-xs text-[#8A4A41] font-sans font-bold">(Obrigatório)</span>
                </h3>
                <p className="text-xs text-[#73635A]">
                  Informe seus dados para emissão do pedido e rastreamento via WhatsApp/E-mail.
                </p>
              </div>
            </div>

            {onOpenLoginModal && (
              <button
                type="button"
                onClick={onOpenLoginModal}
                className="text-xs font-semibold text-[#8A4A41] hover:text-[#522923] underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Já possuo conta (Entrar)</span>
              </button>
            )}
          </div>

          {identError && (
            <div className="p-3 rounded-xl bg-[#FDEDEC] border border-[#FADBD8] text-xs text-[#C0392B] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{identError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#5C4D46] uppercase tracking-wider mb-1">
                Seu Nome Completo *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#A08E84] absolute left-3 top-3" />
                <input
                  type="text"
                  value={identName}
                  onChange={(e) => setIdentName(e.target.value)}
                  placeholder="Ex: Maria Souza"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#5C4D46] uppercase tracking-wider mb-1">
                E-mail para Confirmação *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#A08E84] absolute left-3 top-3" />
                <input
                  type="email"
                  value={identEmail}
                  onChange={(e) => setIdentEmail(e.target.value)}
                  placeholder="seu.email@exemplo.com"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#5C4D46] uppercase tracking-wider mb-1">
                WhatsApp / Celular *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#A08E84] absolute left-3 top-3" />
                <input
                  type="tel"
                  value={identPhone}
                  onChange={(e) => setIdentPhone(e.target.value)}
                  placeholder="(11) 98765-4321"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-1.5 text-[#8C7A70] text-[11px]">
            <ShieldCheck className="w-4 h-4 text-[#3E7B27]" />
            <span>Seus dados cadastrais vinculam o pedido automaticamente à sua conta de fidelidade.</span>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-[#F6EFE9] border border-[#E3D4C9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <img
              src={customer.avatar}
              alt={customer.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-[#C88A84]/40"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-[#2C211B]">{customer.name}</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#522923] text-white">
                  {customer.tier.split(' ')[0]} VIP
                </span>
              </div>
              <span className="text-[#73635A]">{customer.email} • {customer.phone}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-[#8C7A70] block">Pontos a acumular:</span>
              <span className="font-bold text-[#522923]">+{Math.round(total * 0.1)} pts</span>
            </div>
            {onOpenLoginModal && (
              <button
                type="button"
                onClick={onOpenLoginModal}
                className="px-3 py-1.5 rounded-xl border border-[#D9C8BC] hover:bg-white text-xs font-semibold text-[#522923] cursor-pointer"
              >
                Trocar Conta
              </button>
            )}
          </div>
        </div>
      )}

      {/* 2. Payment Methods Selection */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center font-bold text-xs">
            2
          </div>
          <h3 className="font-serif font-bold text-base text-[#2C211B]">
            Forma de Pagamento
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* Method 1: PIX */}
          <div
            onClick={() => onSelectPaymentMethod('pix')}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all bg-white text-left flex flex-col justify-between ${
              paymentMethod === 'pix'
                ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-[#EAF7ED] text-[#2F6B1C]">
                <QrCode className="w-5 h-5" />
              </div>
              {paymentMethod === 'pix' && (
                <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </div>
              )}
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-[#2C211B]">PIX Instantâneo</h4>
              <p className="text-xs text-[#73635A] mt-0.5">Aprovação imediata & 5% bônus em pontos</p>
            </div>
          </div>

          {/* Method 2: Credit Card */}
          <div
            onClick={() => onSelectPaymentMethod('credit_card')}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all bg-white text-left flex flex-col justify-between ${
              paymentMethod === 'credit_card'
                ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-[#FAF0ED] text-[#8A4A41]">
                <CreditCard className="w-5 h-5" />
              </div>
              {paymentMethod === 'credit_card' && (
                <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </div>
              )}
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-[#2C211B]">Cartão de Crédito</h4>
              <p className="text-xs text-[#73635A] mt-0.5">Até 3x sem juros</p>
            </div>
          </div>

          {/* Method 3: Store Pickup */}
          <div
            onClick={() => onSelectPaymentMethod('store_pickup')}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all bg-white text-left flex flex-col justify-between ${
              paymentMethod === 'store_pickup'
                ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-xl bg-[#F2EAE1] text-[#5C4D46]">
                <Store className="w-5 h-5" />
              </div>
              {paymentMethod === 'store_pickup' && (
                <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </div>
              )}
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-[#2C211B]">Pagar na Retirada</h4>
              <p className="text-xs text-[#73635A] mt-0.5">Diretamente no balcão do Ateliê</p>
            </div>
          </div>

        </div>
      </div>

      {/* Method Sub-screens */}
      {paymentMethod === 'pix' && (
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs space-y-5">
          {/* Beneficiary Card */}
          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E0D4C8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[#522923] font-bold">
                <Building2 className="w-4 h-4 text-[#8A4A41]" />
                <span>Conta Oficial: {ATELIE_PIX_CONFIG.bank}</span>
              </div>
              <p className="text-[#5C4D46]">
                <strong>Titular:</strong> {ATELIE_PIX_CONFIG.name}
              </p>
              <p className="text-[#73635A]">
                <strong>Chave (E-mail):</strong> {ATELIE_PIX_CONFIG.phoneDisplay}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyKeyOnly}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF0ED] border border-[#D9C8BC] text-[#8A4A41] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto shadow-2xs"
            >
              {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey ? 'Chave Copiada!' : 'Copiar Chave (Celular)'}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Visual QR Code Generated */}
            <div className="p-3 bg-white rounded-2xl border-2 border-[#E8DFD8] shadow-xs shrink-0 flex flex-col items-center">
              <div className="w-44 h-44 bg-[#FAF7F2] rounded-xl flex items-center justify-center border border-[#E0D4C8] relative p-1 overflow-hidden">
                <img 
                  src={qrCodeUrl} 
                  alt="QR Code PIX - Tortas Doce Aurora" 
                  className="w-full h-full object-contain rounded-lg"
                  loading="eager"
                />
              </div>
              <span className="text-[10px] text-[#8C7A70] mt-2 font-medium">Abra o app do seu banco</span>
            </div>

            {/* PIX Copy-Paste Box */}
            <div className="flex-1 space-y-3 w-full">
              <div className="flex items-center justify-between">
                <h4 className="font-serif font-bold text-sm text-[#2C211B]">
                  PIX Copia e Cola com valor exato:
                </h4>
                <span className="text-xs font-bold text-[#8A4A41] bg-[#FAF0ED] px-2.5 py-1 rounded-full border border-[#EACEC8]">
                  R$ {total.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#D9C8BC] text-[10px] font-mono text-[#5C4D46] break-all max-h-20 overflow-y-auto leading-relaxed select-all">
                {pixCode}
              </div>

              <button
                type="button"
                onClick={handleCopyPix}
                className="w-full py-3 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
              >
                {copiedPix ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedPix ? 'Código Completo Copiado!' : 'Copiar Código PIX Copia e Cola'}</span>
              </button>

              <div className="flex items-center justify-between text-[11px] text-[#8C7A70] pt-1">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C88A84]" />
                  <span>Código válido para esta encomenda</span>
                </div>
                <span className="text-[#3E7B27] font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Sem taxas
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {paymentMethod === 'credit_card' && (
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">Número do Cartão:</label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">Nome no Cartão:</label>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">Validade:</label>
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">CVV:</label>
                <input
                  type="text"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">Parcelamento:</label>
              <select
                value={installments}
                onChange={(e) => setInstallments(e.target.value)}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              >
                <option value="1">1x de R$ {total.toFixed(2).replace('.', ',')} (à vista sem juros)</option>
                <option value="2">2x de R$ {(total / 2).toFixed(2).replace('.', ',')} (sem juros)</option>
                <option value="3">3x de R$ {(total / 3).toFixed(2).replace('.', ',')} (sem juros)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {paymentMethod === 'store_pickup' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF0ED] border border-[#EACEC8] text-xs text-[#522923] space-y-1">
          <h4 className="font-bold text-sm">Confirmação de Pagamento no Balcão</h4>
          <p>
            Sua encomenda será agendada e confeccionada normalmente. O pagamento de <strong>R$ {total.toFixed(2).replace('.', ',')}</strong> poderá ser realizado via Cartão, PIX ou Dinheiro no momento da retirada.
          </p>
        </div>
      )}

      {/* Submit Button */}
      <div className="pt-4 border-t border-[#E8DFD8]">
        <button
          type="button"
          onClick={handleFinalize}
          disabled={isProcessing}
          className="w-full py-4 px-6 rounded-2xl bg-[#522923] hover:bg-[#3E1D19] disabled:opacity-70 text-white font-semibold text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
        >
          {isProcessing ? (
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Confirmando encomenda com o Ateliê...</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-[#DDBEA9]" />
              <span>
                {paymentMethod === 'store_pickup' 
                  ? 'Finalizar & Reservar Encomenda' 
                  : `Finalizar & Confirmar Pagamento (R$ ${total.toFixed(2).replace('.', ',')})`}
              </span>
            </>
          )}
        </button>
      </div>

    </div>
  );
};
