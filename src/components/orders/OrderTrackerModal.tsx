import React, { useState, useEffect } from 'react';
import { 
  X, 
  Clock, 
  MapPin, 
  Truck, 
  Phone, 
  MessageCircle, 
  Thermometer, 
  Sparkles, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  Camera, 
  AlertCircle 
} from 'lucide-react';
import { CustomCakeOrder } from '../../types';

interface OrderTrackerModalProps {
  order: CustomCakeOrder;
  onClose: () => void;
  onAdvanceStatus?: (orderId: string) => void;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  order,
  onClose,
  onAdvanceStatus
}) => {
  // Live GPS vehicle pulse simulator
  const [courierProgress, setCourierProgress] = useState(65);
  const [etaMinutes, setEtaMinutes] = useState(order.deliveryEtaMinutes || 35);

  useEffect(() => {
    const timer = setInterval(() => {
      setCourierProgress((prev) => (prev >= 98 ? 98 : prev + 1));
      setEtaMinutes((prev) => (prev > 5 ? prev - 1 : 5));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const stepsList = [
    { key: 'confirmado', label: 'Pedido Confirmado', time: '08:32', desc: 'Pagamento autenticado e agendamento registrado' },
    { key: 'selecionando_ingredientes', label: 'Seleção dos Ingredientes', time: '09:15', desc: 'Favas de baunilha Bourbon e frutas silvestres colhidas hoje' },
    { key: 'em_producao', label: 'Em Produção & Fornada', time: '10:45', desc: 'Massas assadas e camadas de recheio descansando em câmara fria' },
    { key: 'confeitaria_finalizacao', label: 'Confeitaria & Decoração', time: '13:20', desc: 'Chef Aurora aplicando o acabamento e adereços artísticos' },
    { key: 'a_caminho', label: order.deliveryType === 'delivery' ? 'Em Rota de Entrega' : 'Pronto para Retirada', time: '15:00', desc: order.deliveryType === 'delivery' ? 'Van climatizada #03 a caminho do seu endereço' : 'Aguardando no balcão VIP do ateliê na Jardim das Flores' },
    { key: 'entregue', label: 'Entregue com Sucesso', time: '--:--', desc: 'Comemoração concluída!' }
  ];

  const getStepStatus = (stepKey: string) => {
    const orderStatusOrder = [
      'confirmado', 
      'selecionando_ingredientes', 
      'em_producao', 
      'confeitaria_finalizacao', 
      'a_caminho', 
      'pronto_retirada', 
      'entregue'
    ];
    
    const currentIdx = orderStatusOrder.indexOf(order.status);
    const targetIdx = orderStatusOrder.indexOf(stepKey);

    if (currentIdx > targetIdx) return 'completed';
    if (currentIdx === targetIdx) return 'current';
    return 'upcoming';
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl border border-[#E8DFD8] overflow-hidden my-auto">
        
        {/* Modal Header */}
        <div className="bg-[#FAF7F2] p-5 sm:p-6 border-b border-[#E8DFD8] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#522923] text-white flex items-center justify-center font-serif text-lg font-bold">
              M
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C88A84] animate-ping" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#8A4A41]">
                  Radar de Confeitaria em Tempo Real
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2C211B]">
                Pedido #{order.id} • {order.occasionDetails}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#8C7A70] hover:bg-[#EFE6DC] hover:text-[#2C211B] transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Live Delivery / Production Status Hero Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#522923] to-[#381B17] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#DDBEA9] tracking-wider block">
                Status Atual
              </span>
              <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                {order.status === 'confeitaria_finalizacao' 
                  ? 'Decoração Artística em Andamento' 
                  : order.status === 'a_caminho' 
                    ? 'Van Climatizada em Trânsito' 
                    : order.status === 'entregue'
                      ? 'Pedido Entregue e Concluído'
                      : 'Em Produção no Ateliê'}
              </h3>
              <p className="text-xs text-[#EAD8D4] mt-1">
                {order.statusHistory[order.statusHistory.length - 1]?.note || 'Seguindo rigorosos padrões de alta confeitaria.'}
              </p>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-white/15">
              <span className="text-[10px] text-[#DDBEA9] uppercase font-semibold">Previsão Estimada</span>
              <div className="font-serif text-2xl font-bold text-white">
                {order.scheduledTimeSlot}
              </div>
            </div>
          </div>

          {/* Simulated Live GPS Map View (if delivery) or Pickup Station */}
          {order.deliveryType === 'delivery' ? (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD8] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#8A4A41]" />
                  <span className="text-xs font-bold text-[#2C211B]">
                    Transporte Climatizado Ativo
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 text-[11px] font-semibold border border-blue-200">
                  <Thermometer className="w-3.5 h-3.5 text-blue-600" />
                  <span>14.2°C Controlado</span>
                </div>
              </div>

              {/* Graphical Street Map Simulation */}
              <div className="h-32 rounded-xl bg-[#EBE3DB] border border-[#D9C8BC] relative overflow-hidden flex items-center justify-center">
                {/* Simulated Street Grid lines */}
                <div className="absolute inset-0 opacity-25 bg-[linear-gradient(to_right,#BFA99B_1px,transparent_1px),linear-gradient(to_bottom,#BFA99B_1px,transparent_1px)] bg-[size:24px_24px]" />

                {/* Destination Pin */}
                <div className="absolute top-4 right-8 flex items-center gap-1 z-10">
                  <div className="w-6 h-6 rounded-full bg-[#522923] text-white flex items-center justify-center shadow-md">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded shadow-xs text-[#2C211B]">
                    {order.deliveryAddress?.neighborhood || 'Seu Endereço'}
                  </span>
                </div>

                {/* Atelier Origin Pin */}
                <div className="absolute bottom-4 left-6 flex items-center gap-1 z-10">
                  <div className="w-6 h-6 rounded-full bg-[#8A4A41] text-white flex items-center justify-center shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded shadow-xs text-[#2C211B]">
                    Ateliê Doce Aurora
                  </span>
                </div>

                {/* Moving Vehicle */}
                <div 
                  className="absolute transition-all duration-1000 flex items-center gap-1 z-20"
                  style={{ left: `${courierProgress}%`, top: '45%' }}
                >
                  <div className="p-1.5 rounded-full bg-[#C88A84] text-white shadow-lg animate-bounce">
                    <Truck className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Courier info card */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-2 gap-2 text-xs">
                <div>
                  <span className="text-[#8C7A70]">Condutor Responsável:</span>
                  <p className="font-semibold text-[#2C211B]">
                    {order.courierName || 'Carlos Eduardo (Van Climatizada #03)'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="tel:+5511900000000"
                    className="px-3 py-1.5 rounded-xl border border-[#D9C8BC] hover:bg-white text-xs font-semibold text-[#522923] flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C88A84]" />
                    <span>Ligar</span>
                  </a>
                  <a
                    href="https://wa.me/5585900000000"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-[#25D366] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-[#1EBE5D] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-[#FAF0ED] border border-[#EACEC8] text-xs text-[#522923] space-y-1">
              <h4 className="font-bold text-sm">Pronta para Retirada no Ateliê</h4>
              <p>Endereço: Rua das Acácias, 100 - Jardim das Flores, Fortaleza - CE.</p>
              <p className="text-[11px] text-[#73635A]">
                Apresente o código do pedido <strong>#{order.id}</strong> na recepção.
              </p>
            </div>
          )}

          {/* Real Live Confection Backstage Photo */}
          {order.confectionPhoto && (
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#8A4A41]" />
                  <h4 className="font-serif font-bold text-sm text-[#2C211B]">
                    Registro Fotográfico da Confeitaria (Chef Aurora)
                  </h4>
                </div>
                <span className="text-[10px] bg-[#FAF0ED] text-[#8A4A41] font-semibold px-2.5 py-0.5 rounded-full">
                  Foto Real do Seu Pedido
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <img
                  src={order.confectionPhoto}
                  alt="Foto da Confeitaria"
                  className="w-full sm:w-48 h-32 object-cover rounded-xl border border-[#E0D4C8] shadow-xs shrink-0"
                />
                <div className="text-xs text-[#5C4D46] space-y-1.5">
                  <p className="font-medium">
                    "{order.confectionerNotes || 'Torta finalizada com degradê suave rose gold e folhas de ouro 24k comestíveis aplicadas à mão.'}"
                  </p>
                  <p className="text-[11px] text-[#8C7A70]">
                    Estruturada com base firme para transporte e refrigerada a 4°C antes de ser acomodada na caixa térmica rígida.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Timeline of production steps */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#2C211B]">
              Histórico Detalhado do Pedido
            </h4>

            <div className="space-y-3 border-l-2 border-[#E8DFD8] ml-2 pl-4">
              {stepsList.map((st) => {
                const statusType = getStepStatus(st.key);
                return (
                  <div key={st.key} className="relative group">
                    {/* Circle Pin on line */}
                    <div className={`absolute -left-[23px] top-0.5 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center ${
                      statusType === 'completed'
                        ? 'border-[#522923] bg-[#522923] text-white'
                        : statusType === 'current'
                          ? 'border-[#C88A84] bg-white ring-4 ring-[#FAF0ED]'
                          : 'border-[#D9C8BC] bg-white'
                    }`}>
                      {statusType === 'completed' && <CheckCircle2 className="w-3 h-3 text-white" />}
                      {statusType === 'current' && <span className="w-1.5 h-1.5 rounded-full bg-[#C88A84]" />}
                    </div>

                    <div className="text-xs">
                      <div className="flex items-center justify-between">
                        <span className={`font-bold ${statusType === 'current' ? 'text-[#8A4A41]' : 'text-[#2C211B]'}`}>
                          {st.label}
                        </span>
                        <span className="text-[10px] text-[#8C7A70]">{st.time}</span>
                      </div>
                      <p className="text-[11px] text-[#73635A] mt-0.5">{st.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FAF7F2] border-t border-[#E8DFD8] flex items-center justify-between">
          <span className="text-[11px] text-[#8C7A70]">Dúvidas? Fale com a Concierge a qualquer momento.</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#522923] text-white text-xs font-semibold hover:bg-[#3E1D19] transition-colors cursor-pointer"
          >
            Fechar Radar
          </button>
        </div>

      </div>
    </div>
  );
};
