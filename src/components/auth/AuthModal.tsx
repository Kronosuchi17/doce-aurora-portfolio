import React, { useState } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Sparkles, 
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  ChefHat
} from 'lucide-react';
import { CustomerProfile } from '../../types';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { supabaseService } from '../../services/supabaseService';
import { AUTHORIZED_ADMIN_EMAILS } from '../../utils/authUtils';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (profile: CustomerProfile) => void;
  initialMode?: 'login' | 'register';
  messageTitle?: string;
  messageSubtitle?: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  initialMode = 'login',
  messageTitle,
  messageSubtitle
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!email.trim() || !email.includes('@')) {
      setError('Por favor, informe um e-mail válido.');
      return;
    }

    if (!password || password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Por favor, informe seu nome completo.');
        return;
      }
      if (!phone.trim()) {
        setError('Por favor, informe seu WhatsApp para contato.');
        return;
      }
    }

    setIsLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const isTargetAdmin = !isSupabaseConfigured() && AUTHORIZED_ADMIN_EMAILS.some(adminEmail => adminEmail.toLowerCase() === normalizedEmail);

      if (!isSupabaseConfigured()) {
        // Safe local authentication fallback when Supabase keys are not yet configured in .env
        const simulatedUser: CustomerProfile = {
          id: `local-usr-${Date.now()}`,
          name: mode === 'register' ? name.trim() : (isTargetAdmin ? 'Chef Aurora (Admin)' : (email.split('@')[0] || 'Cliente Exemplo')),
          email: email.trim(),
          phone: phone.trim() || '(11) 98765-4321',
          avatar: isTargetAdmin ? 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80' : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          tier: isTargetAdmin ? 'Cliente VIP' : 'Gourmet Club Silver',
          points: isTargetAdmin ? 9999 : 100,
          completedOrdersCount: 0,
          role: isTargetAdmin ? 'admin' : 'customer',
          defaultAddress: {
            street: '',
            number: '',
            complement: '',
            neighborhood: '',
            city: 'São Paulo',
            zipCode: ''
          },
          events: []
        };
        
        onLoginSuccess(simulatedUser);
        onClose();
        return;
      }

      if (mode === 'register') {
        // Real Supabase Sign Up
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password: password,
          options: {
            data: {
              name: name.trim(),
              phone: phone.trim()
            }
          }
        });

        if (signUpError) {
          if (signUpError.message.includes('already registered') || signUpError.message.includes('User already registered')) {
            setError('Este e-mail já está cadastrado. Por favor, utilize a aba "Entrar".');
          } else {
            setError(signUpError.message);
          }
          setIsLoading(false);
          return;
        }

        if (data.user) {
          const newProfile: CustomerProfile = {
            id: data.user.id,
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            avatar: isTargetAdmin ? 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80' : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
            tier: 'Gourmet Club Silver',
            points: 100,
            completedOrdersCount: 0,
            role: isTargetAdmin ? 'admin' : 'customer',
            defaultAddress: {
              street: '',
              number: '',
              complement: '',
              neighborhood: '',
              city: 'São Paulo',
              zipCode: ''
            },
            events: []
          };

          // Save profile in Supabase table
          await supabaseService.saveProfile(newProfile);

          if (data.session) {
            onLoginSuccess(newProfile);
            onClose();
          } else {
            setSuccessMessage('Conta criada com sucesso! Verifique seu e-mail para confirmar seu cadastro se a confirmação estiver ativada, ou faça login.');
            setMode('login');
          }
        }
      } else {
        // Real Supabase Sign In
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password
        });

        if (signInError) {
          if (signInError.message.includes('Invalid login credentials')) {
            setError('E-mail ou senha incorretos. Verifique suas credenciais.');
          } else {
            setError(signInError.message);
          }
          setIsLoading(false);
          return;
        }

        if (data.user) {
          // Fetch real customer profile from Supabase
          let profile = await supabaseService.getProfile(data.user.id);
          
          if (!profile) {
            // If profile record does not exist yet, build from user metadata
            const meta = data.user.user_metadata || {};
            profile = {
              id: data.user.id,
              name: meta.name || data.user.email?.split('@')[0] || 'Cliente Exemplo',
              email: data.user.email || email.trim(),
              phone: meta.phone || '',
              avatar: isTargetAdmin ? 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80' : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
              tier: 'Gourmet Club Silver',
              points: 100,
              completedOrdersCount: 0,
              role: 'customer',
              defaultAddress: {
                street: '',
                number: '',
                complement: '',
                neighborhood: '',
                city: 'São Paulo',
                zipCode: ''
              },
              events: []
            };
            await supabaseService.saveProfile(profile);
          }

          onLoginSuccess(profile);
          onClose();
        }
      }
    } catch (err: any) {
      setError(err?.message || 'Ocorreu um erro ao conectar com o serviço de autenticação.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-[#FAF7F2] rounded-3xl border border-[#E8DFD8] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Top Accent */}
        <div className="h-2 bg-gradient-to-r from-[#8A4A41] via-[#C88A84] to-[#522923]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#73635A] hover:text-[#2C211B] shadow-xs transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8 space-y-5">
          
          {/* Header Title */}
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF0ED] text-[11px] font-semibold text-[#8A4A41] border border-[#F4DDD8]">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>Ateliê Doce Aurora • Confeitaria Fina</span>
            </div>
            
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.02em] text-[#2C211B]">
              {messageTitle || (mode === 'login' ? 'Acessar sua Conta' : 'Criar sua Conta')}
            </h2>
            
            <p className="text-xs text-[#73635A]">
              {messageSubtitle || (mode === 'login' 
                ? 'Acesse seu histórico, acompanhe encomendas e use seus pontos VIP.' 
                : 'Cadastre-se para acumular pontos no Clube Gourmet e salvar seus pedidos.')}
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex p-1 rounded-2xl bg-[#EFE6DC] border border-[#E2D6C9]">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); setSuccessMessage(''); }}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-[#522923] shadow-xs'
                  : 'text-[#73635A] hover:text-[#2C211B]'
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); setSuccessMessage(''); }}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-white text-[#522923] shadow-xs'
                  : 'text-[#73635A] hover:text-[#2C211B]'
              }`}
            >
              Criar Conta (+100 pts)
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-[#FDEDEC] border border-[#FADBD8] text-xs text-[#C0392B] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3 rounded-xl bg-[#EAF7ED] border border-[#D0ECC7] text-xs text-[#2F6B1C] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-bold text-[#5C4D46] uppercase tracking-wider mb-1">
                  Nome Completo *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#A08E84] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Maria Souza"
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-[#5C4D46] uppercase tracking-wider mb-1">
                E-mail *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#A08E84] absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.email@exemplo.com"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-bold text-[#5C4D46] uppercase tracking-wider mb-1">
                  WhatsApp / Celular *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#A08E84] absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 98765-4321"
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
                  />
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-bold text-[#5C4D46] uppercase tracking-wider">
                  Senha * (mínimo 6 caracteres)
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#A08E84] absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-[#522923] hover:bg-[#3E1D19] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processando...</span>
                </div>
              ) : (
                <>
                  <span>{mode === 'login' ? 'Entrar no Ateliê' : 'Cadastrar e Ganhar 100 pts'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};
