/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  ShieldCheck, 
  Smartphone, 
  Zap, 
  Star, 
  MessageCircle, 
  Gift, 
  Truck,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(584); // 09:44 in seconds

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#ED1C1D] text-white py-2 px-4 text-center font-bold text-sm md:text-base flex items-center justify-center gap-2 shadow-lg">
      <Clock size={18} className="animate-pulse" />
      <span>Essa promoção acaba em {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
    </div>
  );
};

const SocialProof = () => {
  const [notification, setNotification] = useState<{ name: string; city: string; action: string } | null>(null);
  const names = ["Carlos", "Marcos", "Rafael", "João", "Pedro", "Lucas", "Bruno", "Marcelo", "Felipe", "Gustavo"];
  const cities = ["São Paulo", "Fortaleza", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Salvador", "Recife", "Porto Alegre", "Manaus", "Brasília"];
  const actions = ["acabou de comprar", "garantiu o pacote", "adquiriu agora"];

  useEffect(() => {
    const showNotification = () => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomCity = cities[Math.floor(Math.random() * cities.length)];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      
      setNotification({ name: randomName, city: randomCity, action: randomAction });
      
      setTimeout(() => {
        setNotification(null);
      }, 4000);
    };

    const interval = setInterval(showNotification, 10000);
    // Initial delay
    setTimeout(showNotification, 3000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, x: -50, y: 20 }}
          animate={{ opacity: 1, x: 20, y: -20 }}
          exit={{ opacity: 0, x: -50 }}
          className="fixed bottom-20 left-0 z-40 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-lg shadow-2xl flex items-center gap-3 max-w-[280px]"
        >
          <div className="w-10 h-10 rounded-full bg-[#ED1C1D] flex items-center justify-center text-white font-bold shrink-0">
            {notification.name[0]}
          </div>
          <div className="text-xs text-white">
            <p className="font-bold">{notification.name} de {notification.city}</p>
            <p className="opacity-80">{notification.action}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Carousel = () => {
  const images = [
    "https://infostart.shop/wp-content/uploads/2025/07/1-1024x1024-min.webp",
    "https://infostart.shop/wp-content/uploads/2025/07/3-1024x1024-min.webp",
    "https://infostart.shop/wp-content/uploads/2025/07/2-1024x1024-min.webp"
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl aspect-square bg-zinc-900">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "w-2 h-2 rounded-full transition-all",
              i === currentIndex ? "bg-[#ED1C1D] w-6" : "bg-white/30"
            )} 
          />
        ))}
      </div>
    </div>
  );
};

const AccordionItem = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex items-center justify-between text-left font-bold text-white hover:text-[#ED1C1D] transition-colors uppercase tracking-tight"
      >
        <span>{title}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-zinc-400 text-sm">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const UpsellModal = ({ isOpen, onClose, onConfirm }: { isOpen: boolean; onClose: () => void; onConfirm: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-zinc-900 border-2 border-[#ED1C1D] p-6 rounded-3xl max-w-md w-full text-center shadow-[0_0_50px_rgba(237,28,29,0.3)]"
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#ED1C1D] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              Oferta Exclusiva
            </div>
            <h3 className="text-[20px] font-black text-white mb-4 leading-tight uppercase">
              Espere! Você pode levar o Premium com Desconto Especial
            </h3>
            <div className="mb-6">
              <img 
                src="https://infostart.shop/wp-content/uploads/2026/01/27_00___6_-removebg-preview.png" 
                alt="Premium Upsell" 
                className="w-full max-w-[80px] mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-zinc-300 mb-8">
              Por apenas R$15 você recebe acesso vitalício + atualizações + todos os bônus.
            </p>
            <button 
              onClick={onConfirm}
              className="w-full bg-[#ED1C1D] hover:bg-[#c41617] text-white font-black py-4 rounded-xl mb-4 transition-all transform hover:scale-105 active:scale-95 shadow-lg uppercase tracking-tighter text-[16px]"
            >
              QUERO O PREMIUM COM DESCONTO!
            </button>
            <button 
              onClick={onClose}
              className="text-zinc-500 hover:text-white text-sm font-medium transition-colors underline underline-offset-4"
            >
              Continuar com a oferta básica
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBasicClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const confirmUpsell = () => {
    window.location.href = "https://pay.lowify.com.br/go.php?offer=logpknd";
  };

  const closeUpsell = () => {
    setIsModalOpen(false);
    window.location.href = "https://pay.lowify.com.br/checkout?product_id=55mb6x";
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#ED1C1D] selection:text-white overflow-x-hidden">
      <CountdownTimer />
      <SocialProof />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-[22px] font-black mb-6 leading-[0.95] tracking-tighter uppercase italic">
            O Pacote Definitivo de <span className="text-[#ED1C1D]">Manuais de Serviço</span> para Motos
          </h1>
          <p className="text-[15px] text-zinc-400 mb-10 font-medium max-w-2xl mx-auto">
            Tenha acesso vitalício ao mais completo acervo de manuais do Brasil e economize muito com manutenções. Tudo o que um mecânico ou entusiasta precisa!
          </p>

          <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-3xl mb-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ED1C1D] to-transparent" />
            <p className="text-[18px] text-zinc-500 line-through font-bold mb-1 uppercase tracking-widest">DE R$97,00 POR:</p>
            <p className="text-[55px] font-black text-[#ED1C1D] mb-8 tracking-tighter">R$ 10,00</p>
            
            <a 
              href="#pricing"
              className="block w-full bg-[#ED1C1D] hover:bg-[#c41617] text-white font-black py-5 rounded-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_30px_rgba(237,28,29,0.4)] text-[16px] uppercase tracking-tighter mb-4"
            >
              QUERO ACESSAR AGORA!
            </a>
            
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest">
              <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-[#ED1C1D]" /> Pagamento Único</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-[#ED1C1D]" /> Sem Mensalidade</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-[#ED1C1D]" /> Acesso Vitalício</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 px-6 bg-zinc-900/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[21px] font-black mb-12 text-center uppercase tracking-tighter italic">
            VANTAGENS DO NOSSO <span className="text-[#ED1C1D]">pacotão de manuais</span> para motos
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5 hover:border-[#ED1C1D]/30 transition-colors">
              <Zap className="text-[#ED1C1D] mb-6" size={40} />
              <h3 className="text-xl font-black mb-4 uppercase tracking-tight">Modelos atualizados</h3>
              <ul className="space-y-2 text-zinc-400 font-bold uppercase text-sm tracking-wide">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Honda</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Yamaha</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Suzuki</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Dafra</li>
              </ul>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5 hover:border-[#ED1C1D]/30 transition-colors">
              <Smartphone className="text-[#ED1C1D] mb-6" size={40} />
              <h3 className="text-xl font-black mb-4 uppercase tracking-tight">ACESSO VITALÍCIO</h3>
              <ul className="space-y-2 text-zinc-400 font-bold uppercase text-sm tracking-wide">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Acesse quando quiser</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Disponível 24 horas</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Acesse celular ou computador</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> 7 dias de garantia</li>
              </ul>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5 hover:border-[#ED1C1D]/30 transition-colors">
              <ShieldCheck className="text-[#ED1C1D] mb-6" size={40} />
              <h3 className="text-xl font-black mb-4 uppercase tracking-tight">CONTEUDO ATUALIZADO</h3>
              <ul className="space-y-2 text-zinc-400 font-bold uppercase text-sm tracking-wide">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Novos manuais</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Método atualizado</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Motos Mais Vendidas</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#ED1C1D] rounded-full" /> Atualização constante</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black mb-12 text-center uppercase tracking-tighter italic">
          O Que nossos <span className="text-[#ED1C1D]">Clientes Dizem</span>
        </h2>
        <div className="max-w-lg mx-auto">
          <Carousel />
        </div>
      </section>

      {/* Bonuses Section */}
      <section className="py-16 px-6 bg-zinc-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-[#ED1C1D] text-white px-6 py-2 rounded-full font-black uppercase tracking-widest text-sm mb-6">
            3 SUPER BÔNUS EXCLUSIVOS
          </div>
          <h2 className="text-[25px] font-black mb-12 uppercase tracking-tighter italic">
            Leve Mais 3 Bônus na <span className="text-[#ED1C1D]">Super Oferta!</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                id: "01",
                title: "catálogo de peças honda",
                price: "R$29,90",
                img: "https://infostart.shop/wp-content/uploads/2025/05/1738341020.png"
              },
              {
                id: "02",
                title: "catálogo de peças shineray",
                price: "R$19,90",
                img: "https://infostart.shop/wp-content/uploads/2025/05/1738340972.png"
              },
              {
                id: "03",
                title: "Entrega",
                price: "Grátis",
                img: "https://infostart.shop/wp-content/uploads/2025/05/1738340946.png"
              }
            ].map((bonus, idx) => (
              <div key={idx} className="bg-zinc-900 p-6 rounded-3xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-4 right-4 bg-[#ED1C1D] text-white w-10 h-10 rounded-full flex items-center justify-center font-black text-xs">
                  {bonus.id}
                </div>
                <img src={bonus.img} alt={bonus.title} className="w-full h-48 object-contain mb-6 group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                <h3 className="text-lg font-black mb-2 uppercase tracking-tight">{bonus.title}</h3>
                <p className="text-zinc-500 line-through text-sm font-bold uppercase mb-1">De {bonus.price}</p>
                <p className="text-[#009300] font-black uppercase tracking-widest">Você leva de Graça!</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-[20px] font-black mb-6 uppercase tracking-tighter italic">
          receba o pacote de manuais de motos pelo seu <span className="text-[#ED1C1D]">WhatsApp e e-mail</span> e acesse como preferir
        </h2>
        <div className="mb-8">
          <img 
            src="https://infostart.shop/wp-content/uploads/2026/03/TABLE-1.webp" 
            alt="Entrega" 
            className="w-full max-w-2xl mx-auto rounded-3xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="mb-4">
          <img 
            src="https://infostart.shop/wp-content/uploads/2026/01/WhatsApp.svg" 
            alt="WhatsApp" 
            className="w-12 h-12 mx-auto"
            referrerPolicy="no-referrer"
          />
        </div>
        <p className="text-[12px] font-bold text-zinc-400 uppercase tracking-tight">
          Após a compra, você recebe acesso aos Manuais diretamente no seu WhatsApp e E-mail.
        </p>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 px-6 bg-[#ED1C1D]/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-[24px] font-black mb-16 text-center uppercase tracking-tighter italic">
            ESCOLHA A MELHOR OPÇÃO PARA VOCÊ:
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Card 1 - Basic */}
            <div className="bg-zinc-900 rounded-[40px] p-8 border border-white/10 flex flex-col relative overflow-hidden">
              <div className="mb-8">
                <img 
                  src="https://infostart.shop/wp-content/uploads/2026/01/27_00___5_-removebg-preview.png" 
                  alt="Básico" 
                  className="w-full aspect-square object-cover rounded-3xl mb-6"
                  referrerPolicy="no-referrer"
                />
                <h3 className="text-2xl font-black mb-2 uppercase tracking-tighter">Básico <span className="text-[#ED1C1D] line-through">sem os bônus</span></h3>
                <div className="space-y-2 text-zinc-400 font-bold uppercase text-sm tracking-widest mb-6">
                  <p className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D]" /> Pacote Manuais de Motos</p>
                  <p className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D]" /> 1 Ano de Acesso sem Atualizações</p>
                </div>
              </div>
              
              <div className="mt-auto text-center">
                <p className="text-zinc-500 font-bold uppercase text-xs tracking-widest mb-1">Você vai investir somente...</p>
                <p className="text-5xl font-black text-white mb-8 tracking-tighter">R$10</p>
                
                <button 
                  onClick={handleBasicClick}
                  className="w-full border-2 border-white/20 hover:border-white text-white font-black py-4 rounded-2xl transition-all uppercase tracking-tighter text-[16px]"
                >
                  quero so a oferta básica
                </button>
              </div>
            </div>

            {/* Card 2 - Super Offer */}
            <div className="bg-zinc-900 rounded-[40px] p-8 border-4 border-[#ED1C1D] flex flex-col relative shadow-[0_20px_60px_rgba(237,28,29,0.2)]">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#ED1C1D] text-white px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs whitespace-nowrap">
                Esse é o mais vantajoso!
              </div>
              
              <div className="mb-8">
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter text-white">SUPER OFERTA COM BÔNUS EXCLUSIVOS!</h3>
                <img 
                  src="https://infostart.shop/wp-content/uploads/2026/01/27_00___6_-removebg-preview.png" 
                  alt="Super Oferta" 
                  className="w-full aspect-square object-cover rounded-3xl mb-6"
                  referrerPolicy="no-referrer"
                />
                <ul className="space-y-3 text-[12px] font-bold uppercase tracking-tight text-zinc-300">
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Pacote Manuais de Motos</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Catálogo de Peças Honda</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Catálogo de Peças Yamaha</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Catálogo de Peças Shineray</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Nacionais e importadas</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Mais de 140 Manuais de Serviços</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Garantia incondicional de 7 dias</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Pagamento único</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ED1C1D] shrink-0" /> Acesso Vitalício + atualizações</li>
                </ul>
              </div>
              
              <div className="mt-auto text-center">
                <p className="text-zinc-500 line-through font-bold uppercase text-xs tracking-widest mb-1">DE R$ 197,80</p>
                <p className="text-zinc-400 font-bold uppercase text-xs tracking-widest mb-1">você vai investir só hoje apenas...</p>
                <p className="text-6xl font-black text-[#ED1C1D] mb-8 tracking-tighter">R$19</p>
                
                <a 
                  href="https://pay.lowify.com.br/checkout?product_id=WucLOI"
                  className="block w-full bg-[#ED1C1D] hover:bg-[#c41617] text-white font-black py-5 rounded-2xl transition-all transform hover:scale-[1.05] shadow-[0_10px_30px_rgba(237,28,29,0.4)] text-center uppercase tracking-tighter text-[16px]"
                >
                  QUERO ADQUIRIR TUDO AGORA!
                </a>
                <p className="text-center mt-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  Aproveite agora, você não vai encontrar essa oferta depois.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <div className="mb-10">
          <img 
            src="https://gmmoldes.com/wp-content/uploads/2022/06/7-DIAS.png" 
            alt="Garantia" 
            className="w-full max-w-[75px] mx-auto shadow-2xl rounded-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="mt-6 space-y-1 text-zinc-400 font-bold uppercase tracking-tight text-sm">
            <p>Garantia de 7 Dias</p>
            <p>Reembolso total</p>
            <p>Sem perguntas</p>
            <p>Suporte incluso</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 bg-zinc-900/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black mb-12 text-center uppercase tracking-tighter italic">
            Perguntas <span className="text-[#ED1C1D]">frequentes</span>
          </h2>
          
          <div className="space-y-2">
            <AccordionItem title="QUANDO RECEBEREI O MEU PACOTE?">
              Seu acesso é enviado imediatamente após a confirmação do pagamento para o seu e-mail e WhatsApp cadastrados.
            </AccordionItem>
            <AccordionItem title="O PAGAMENTO É SEGURO?">
              Sim, utilizamos uma das plataformas de pagamento mais seguras do Brasil, com criptografia de ponta a ponta.
            </AccordionItem>
            <AccordionItem title="Como funciona o prazo de garantia?">
              Você tem 7 dias corridos para testar o conteúdo. Se não estiver satisfeito, basta solicitar o reembolso.
            </AccordionItem>
            <AccordionItem title="Preciso ser experiente em mecânica?">
              Não! Os manuais são didáticos e servem tanto para profissionais quanto para entusiastas que querem cuidar da própria moto.
            </AccordionItem>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 py-12 px-6 border-t border-white/5 text-center text-zinc-500 text-xs font-bold uppercase tracking-[0.2em]">
        <p>© 2026 Manuais de Motos - Todos os direitos reservados</p>
      </footer>

      <UpsellModal 
        isOpen={isModalOpen} 
        onClose={closeUpsell} 
        onConfirm={confirmUpsell} 
      />
    </div>
  );
}
