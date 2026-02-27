/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Instagram, 
  MessageCircle, 
  MapPin, 
  Phone, 
  ChevronRight, 
  Star, 
  Heart, 
  Shield, 
  Activity, 
  Users, 
  Baby, 
  Zap,
  BadgeCheck,
  Menu,
  X
} from 'lucide-react';

const WHATSAPP_NUMBER = "5534996623620";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

const trackWhatsAppClick = () => {
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', 'Contact');
  }
};

const SectionTitle = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-12 md:mb-16 px-4">
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-4 ${light ? 'text-brand-gold/80' : 'text-brand-gold'}`}
      >
        {subtitle}
      </motion.p>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-2xl sm:text-3xl md:text-5xl font-serif leading-tight ${light ? 'text-white' : 'text-brand-graphite'}`}
    >
      {children}
    </motion.h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      viewport={{ once: true }}
      className="h-px bg-brand-gold mx-auto mt-6 md:mt-8"
    />
  </div>
);

const Card = ({ title, description, icon: Icon }: { title: string, description: string, icon: any }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white p-8 rounded-2xl shadow-sm border border-brand-gold/5 flex flex-col items-center text-center group transition-all duration-500 hover:shadow-xl hover:border-brand-gold/20"
  >
    <div className="w-16 h-16 rounded-full bg-brand-offwhite flex items-center justify-center mb-6 group-hover:bg-brand-gold transition-colors duration-500">
      <Icon className="w-8 h-8 text-brand-gold group-hover:text-white transition-colors duration-500" />
    </div>
    <h3 className="text-xl font-serif mb-4 text-brand-graphite">{title}</h3>
    <p className="text-sm text-brand-graphite/70 leading-relaxed">{description}</p>
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen selection:bg-brand-gold/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="https://i.ibb.co/QSSg0dz/Brown-Modern-Coffee-Shop-Logo-4.png" 
              alt="Studio Brenda Logo" 
              className="h-12 sm:h-16 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
            <a href="#inicio" className="hover:text-brand-gold transition-colors">Início</a>
            <a href="#sobre" className="hover:text-brand-gold transition-colors">Sobre</a>
            <a href="#beneficios" className="hover:text-brand-gold transition-colors">Benefícios</a>
            <a href="#contato" className="hover:text-brand-gold transition-colors">Contato</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="gold-button" onClick={trackWhatsAppClick}>
              Agendar Aula Gratuita
            </a>
          </nav>

          <div className="flex items-center gap-4 md:hidden">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="gold-button px-4 py-2 text-xs" onClick={trackWhatsAppClick}>
              Agendar
            </a>
            <button className="text-brand-graphite p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-offwhite border-b border-brand-gold/10 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6 text-center text-sm font-medium uppercase tracking-widest">
              <a href="#inicio" className="py-2" onClick={() => setIsMenuOpen(false)}>Início</a>
              <a href="#sobre" className="py-2" onClick={() => setIsMenuOpen(false)}>Sobre</a>
              <a href="#beneficios" className="py-2" onClick={() => setIsMenuOpen(false)}>Benefícios</a>
              <a href="#contato" className="py-2" onClick={() => setIsMenuOpen(false)}>Contato</a>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.ibb.co/Wvkfx13y/brenda-di-hali-studio-de-pilates-ituiutaba-minas-gerais.jpg" 
            alt="Brenda Di-Hali Pilates" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center text-white">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-gold font-medium tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6 text-xs sm:text-sm"
          >
            Studio Brenda Di-Hali
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl sm:text-5xl md:text-7xl font-serif mb-6 sm:mb-8 leading-[1.1] sm:leading-tight"
          >
            Sua vida não precisa ser limitada pela dor.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-base sm:text-lg md:text-xl font-light mb-10 sm:mb-12 max-w-2xl mx-auto text-white/90 leading-relaxed"
          >
            O Pilates transforma seu corpo e eleva sua qualidade de vida. Método personalizado para aliviar dores e proporcionar mais LIBERDADE.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="gold-button w-full sm:w-auto text-base sm:text-lg px-8 sm:px-10 py-4 min-h-[56px] flex items-center justify-center" onClick={trackWhatsAppClick}>
              Agendar Aula Experimental Gratuita
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="outline-gold-button border-white text-white hover:bg-white hover:text-brand-gold w-full sm:w-auto text-base sm:text-lg px-8 sm:px-10 py-4 min-h-[56px] flex items-center justify-center" onClick={trackWhatsAppClick}>
              Falar no WhatsApp
            </a>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 1.2 }}
            className="mt-10 sm:mt-12 text-[10px] sm:text-xs uppercase tracking-widest px-4"
          >
            Atendimento individualizado • Profissionais qualificadas • Ambiente premium
          </motion.p>
        </div>
      </section>

      {/* Bio Section */}
      <section id="sobre" className="py-20 md:py-32 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 sm:mb-8 text-brand-graphite leading-tight">Muito além de um Studio de Pilates.</h2>
            <div className="space-y-4 sm:space-y-6 text-brand-graphite/80 leading-relaxed text-base sm:text-lg">
              <p>
                A Brenda não aprendeu sobre dor apenas nos livros. Com <strong>11 parafusos na coluna</strong>, ela viveu na própria pele os desafios, as limitações e o processo de reconstrução do próprio corpo.
              </p>
              <p>
                Foi nessa jornada que nasceu sua missão: ajudar outras pessoas a recuperarem movimento, segurança e qualidade de vida com técnica, sensibilidade e acompanhamento especializado.
              </p>
              <p>
                Hoje, ela transforma vidas todos os dias através de um método que une experiência real e excelência profissional.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cards Section */}
      <section id="beneficios" className="py-20 md:py-32 px-6 bg-brand-offwhite">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Para quem é">Cada objetivo exige uma estratégia.</SectionTitle>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card 
              icon={Activity}
              title="Dores Crônicas"
              description="Alívio estratégico para dores na coluna, articulações e tensões musculares persistentes."
            />
            <Card 
              icon={Baby}
              title="Gestantes"
              description="Acompanhamento seguro para uma gestação com mais conforto, leveza e preparo para o parto."
            />
            <Card 
              icon={Users}
              title="Idosos"
              description="Foco em equilíbrio, autonomia e fortalecimento para um envelhecimento ativo e seguro."
            />
            <Card 
              icon={Zap}
              title="Atletas"
              description="Melhora de performance, mobilidade e prevenção de lesões para quem exige o máximo do corpo."
            />
            <Card 
              icon={Shield}
              title="Reabilitação"
              description="Recuperação pós-cirúrgica ou de lesões com técnica precisa e respeito aos limites biológicos."
            />
            <Card 
              icon={Heart}
              title="Condicionamento"
              description="Para quem busca um corpo forte, funcional, equilibrado e uma mente em paz."
            />
          </div>
          
          <div className="mt-12 md:mt-16 text-center">
            <p className="text-brand-graphite/60 italic mb-8 text-sm sm:text-base">Quando o corpo funciona bem, a vida flui melhor.</p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="gold-button w-full sm:w-auto inline-flex items-center justify-center min-h-[56px]" onClick={trackWhatsAppClick}>
              Quero iniciar minha experiência
            </a>
          </div>
        </div>
      </section>

      {/* Meditação Block */}
      <section className="py-20 md:py-32 px-6 relative overflow-hidden flex items-center justify-center min-h-[60vh]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/d/1qz8RNYmzFqutf5ibN80OTp-45VtRleD2" 
            alt="Meditação" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 text-white">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm border border-white/20">
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-brand-gold" />
          </div>
          <SectionTitle subtitle="Diferencial" light>Meditação Guiada</SectionTitle>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-12 max-w-2xl mx-auto">
            Após os exercícios, conduzimos você a um momento de relaxamento e meditação guiada, proporcionando bem-estar físico e mental para que deixe o studio leve, renovado.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <div className="px-4 sm:px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-brand-gold font-bold shadow-sm border border-white/10">Exercícios</div>
            <div className="px-4 sm:px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-brand-gold font-bold shadow-sm border border-white/10">Meditação</div>
            <div className="px-4 sm:px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-[10px] sm:text-xs uppercase tracking-widest text-brand-gold font-bold shadow-sm border border-white/10">Massagem</div>
          </div>
        </div>
      </section>

      {/* Prova Social */}
      <section className="py-20 md:py-32 px-6 bg-brand-offwhite overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Mais de 500 avaliações de alunos que recuperaram sua liberdade.">O que dizem sobre o método Brenda Di-Hali</SectionTitle>
          
          <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 overflow-x-auto pb-8 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
            {[
              { 
                name: "Lucas S.", 
                text: "As aulas me ajudaram muito com meu problema na lombar. Só de não precisar continuar tomando medicamento e usando cinta, foi uma das melhores coisas que me aconteceram." 
              },
              { 
                name: "Taiane R.", 
                text: "A melhor de todas! Antes tinha bastante dores e com o tempo fui melhorando, hoje tenho muito mais mobilidade. Eles realmente se importam com cada um de nós." 
              },
              { 
                name: "Mayara C.", 
                text: "Melhor experiência da vida! O Studio e as instrutoras são excelentes. Não há na região uma equipe mais preparada para nos atender." 
              }
            ].map((item, i) => (
              <div key={i} className="min-w-[85vw] md:min-w-0 snap-center bg-white p-8 sm:p-10 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-brand-gold/5 flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-brand-gold text-brand-gold" />)}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Avaliação verificada
                  </div>
                </div>
                <p className="text-brand-graphite/80 italic mb-8 text-base leading-relaxed flex-grow">"{item.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-offwhite flex items-center justify-center text-brand-gold font-serif font-bold">
                    {item.name.charAt(0)}
                  </div>
                  <p className="font-serif font-bold text-brand-graphite text-lg">{item.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 md:py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto bg-brand-graphite rounded-2xl sm:rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-2xl">
          <div className="md:w-1/2 p-10 sm:p-12 md:p-20 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">Seu corpo merece esse cuidado.</h2>
            <p className="text-white/70 text-base sm:text-lg mb-10 leading-relaxed">Agende sua aula experimental gratuita e descubra como o Pilates pode transformar sua rotina.</p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="gold-button text-center py-5 text-lg sm:text-xl min-h-[64px] flex items-center justify-center" onClick={trackWhatsAppClick}>
              Quero agendar minha aula gratuita
            </a>
            <p className="text-white/40 text-[10px] mt-6 uppercase tracking-widest text-center">Vagas limitadas para acompanhamento personalizado.</p>
          </div>
          <div className="md:w-1/2 relative min-h-[300px] sm:min-h-[400px]">
            <img src="https://lh3.googleusercontent.com/d/1pIifIQ2lB1ZSqB2lk4-GCvzuv9pHgzGi" alt="Brenda" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-brand-offwhite pt-20 md:pt-24 pb-12 px-6 border-t border-brand-gold/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="sm:col-span-2">
            <img 
              src="https://i.ibb.co/QSSg0dz/Brown-Modern-Coffee-Shop-Logo-4.png" 
              alt="Studio Brenda Logo" 
              className="h-16 sm:h-20 w-auto object-contain mb-6"
              referrerPolicy="no-referrer"
            />
            <p className="text-brand-graphite/60 max-w-sm leading-relaxed mb-8 text-sm sm:text-base">
              Excelência em Pilates, reabilitação e bem-estar. Um espaço dedicado à sua saúde integral em Ituiutaba.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/brendadihalistudiodepilates" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all shadow-sm">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all shadow-sm" onClick={trackWhatsAppClick}>
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg sm:text-xl mb-6 text-brand-graphite">Contato</h4>
            <ul className="space-y-4 text-brand-graphite/60 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Studio+Brenda+Di-Hali+Pilates+Ituiutaba+Av.+Paranaíba+Marta+Helena" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-brand-gold transition-colors"
                >
                  Av. Paranaíba - Marta Helena<br />Ituiutaba - MG, 38307-160
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span>(34) 99662-3620</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg sm:text-xl mb-6 text-brand-graphite">Horários</h4>
            <ul className="space-y-2 text-brand-graphite/60 text-sm">
              <li>Segunda - Sexta: 06:00 - 20:00</li>
              <li>Sábado e Domingo: Fechado</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-brand-graphite/40 uppercase tracking-widest text-center md:text-left">
          <p>© 2024 Studio Brenda Di-Hali. Todos os direitos reservados.</p>
          <p>Desenvolvido com sofisticação</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <motion.a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={trackWhatsAppClick}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/20 transition-all"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
      </motion.a>
    </div>
  );
}
