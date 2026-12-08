import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Crown, 
  Award, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Edit2, 
  Check, 
  Sparkles, 
  Calendar, 
  Gift,
  Eye,
  EyeOff,
  Lock
} from 'lucide-react';
import { CustomerProfile } from '../../types';
import { maskEmail, maskPhone } from '../../utils/authUtils';

interface ProfileViewProps {
  customer: CustomerProfile;
  onUpdateCustomer: (updated: CustomerProfile) => void;
  isLoggedIn?: boolean;
  onOpenLogin?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  customer,
  onUpdateCustomer,
  isLoggedIn = false,
  onOpenLogin
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showSensitiveData, setShowSensitiveData] = useState(false);
  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);
  const [email, setEmail] = useState(customer.email);
  const [street, setStreet] = useState(customer.defaultAddress?.street || '');
  const [number, setNumber] = useState(customer.defaultAddress?.number || '');
  const [complement, setComplement] = useState(customer.defaultAddress?.complement || '');
  const [neighborhood, setNeighborhood] = useState(customer.defaultAddress?.neighborhood || '');
  const [zipCode, setZipCode] = useState(customer.defaultAddress?.zipCode || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCustomer({
      ...customer,
      name,
      phone,
      email,
      defaultAddress: {
        ...customer.defaultAddress,
        street,
        number,
        complement,
        neighborhood,
        zipCode
      }
    });
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center mx-auto shadow-md ring-8 ring-[#FAF0ED]/50">
          <User className="w-10 h-10 text-[#C88A84]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8A4A41] bg-[#FAF0ED] px-3 py-1 rounded-full">
            Perfil do Cliente
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#2C211B]">
            Você está navegando como visitante
          </h2>
          <p className="text-sm text-[#73635A] max-w-md mx-auto">
            Você pode navegar livremente pelo site. Ao entrar ou criar sua conta, você acumula pontos no Clube VIP e salva seus endereços para compras futuras.
          </p>
        </div>

        <div className="pt-2">
          <button
            onClick={onOpenLogin}
            className="py-3.5 px-8 rounded-full bg-[#522923] hover:bg-[#3E1D19] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <Crown className="w-4 h-4 text-[#D4AF37]" />
            <span>Entrar ou Criar Conta (+100 pts)</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Profile Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#522923] via-[#411F1B] to-[#2E1410] text-white shadow-xl flex flex-col sm:flex-row items-center gap-6">
        <img
          src={customer.avatar}
          alt={customer.name}
          className="w-24 h-24 rounded-full object-cover ring-4 ring-white/20 shadow-lg"
        />
        
        <div className="flex-1 text-center sm:text-left space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/10 text-xs font-semibold text-[#DDBEA9] border border-white/10">
            <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Membro {customer.tier}</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {customer.name}
          </h1>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-[#EAD8D4]">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#DDBEA9]" />
              <span>{showSensitiveData ? customer.email : maskEmail(customer.email)}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#DDBEA9]" />
              <span>{showSensitiveData ? customer.phone : maskPhone(customer.phone)}</span>
            </span>
            <button
              type="button"
              onClick={() => setShowSensitiveData(!showSensitiveData)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[10px] text-[#DDBEA9] transition-colors cursor-pointer"
              title={showSensitiveData ? 'Ocultar dados confidenciais' : 'Exibir dados completos'}
            >
              {showSensitiveData ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              <span>{showSensitiveData ? 'Ocultar' : 'Ver'}</span>
            </button>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xs p-4 rounded-2xl border border-white/15 text-center min-w-[140px]">
          <span className="text-[10px] uppercase font-bold text-[#DDBEA9] block">Pontos Acumulados</span>
          <div className="font-serif text-3xl font-bold text-white my-0.5">
            {customer.points}
          </div>
          <span className="text-[11px] text-[#EAD8D4]">Equivale a R$ 48 OFF</span>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-[#EAF7ED] border border-[#C5E8CE] text-xs font-semibold text-[#2F6B1C] flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>Dados do perfil atualizados com sucesso!</span>
        </div>
      )}

      {/* Main Profile Form */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD8] shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#F2ECE4]">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#2C211B]">
              Dados Pessoais & Endereço Padrão de Entrega
            </h3>
            <p className="text-xs text-[#73635A]">
              Informações utilizadas para pré-preenchimento automático nas encomendas.
            </p>
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 rounded-xl border border-[#D9C8BC] hover:bg-[#FAF7F2] text-xs font-semibold text-[#522923] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>Editar Dados</span>
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(false)}
              className="text-xs text-[#8C7A70] hover:underline cursor-pointer"
            >
              Cancelar
            </button>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider block mb-1">Nome Completo</label>
              <input
                type="text"
                disabled={!isEditing}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] disabled:opacity-75 text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider block mb-1">WhatsApp / Telefone</label>
              <input
                type="text"
                disabled={!isEditing}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] disabled:opacity-75 text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider block mb-1">E-mail para Recibos</label>
              <input
                type="email"
                disabled={!isEditing}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] disabled:opacity-75 text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#F2ECE4]">
            <h4 className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider mb-3">
              Endereço Principal de Entrega
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="text-[11px] font-medium text-[#73635A] block mb-1">Rua / Alameda</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] disabled:opacity-75 text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-[#73635A] block mb-1">Número</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] disabled:opacity-75 text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-[#73635A] block mb-1">Complemento</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={complement}
                  onChange={(e) => setComplement(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] disabled:opacity-75 text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-[#73635A] block mb-1">Bairro</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] disabled:opacity-75 text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-[#73635A] block mb-1">CEP</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] disabled:opacity-75 text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {isEditing && (
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Salvar Alterações
              </button>
            </div>
          )}
        </form>
      </div>

    </div>
  );
};
