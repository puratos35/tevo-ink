/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  Star, 
  ChevronDown, 
  Menu, 
  X,
  MapPin,
  ExternalLink,
  Award,
  CircleCheck
} from "lucide-react";
import { useState, useEffect } from "react";

const WHATSAPP_LINK = "https://wa.me/554888642196?text=*Ol%C3%A1%2C%20vim%20pelo%20site!*%0AQueria%20fazer%20meu%20or%C3%A7amento.";

const PORTFOLIO_DATA = {
  "RESULTADOS": [
    "https://i.imgur.com/mdw7lX3.jpeg",
    "https://i.imgur.com/q6AVXps.jpeg",
    "https://i.imgur.com/lqsI6MA.jpeg",
    "https://i.imgur.com/NplQWTt.jpeg",
    "https://i.imgur.com/IZlZOk9.jpeg",
    "https://i.imgur.com/y4QpRjY.jpeg",
    "https://i.imgur.com/eoCtCJy.jpeg",
    "https://i.imgur.com/CldF2vA.jpeg",
    "https://i.imgur.com/YMBqaQ2.jpeg",
    "https://i.imgur.com/eGTGut7.jpeg",
    "https://i.imgur.com/VtHKTuv.jpeg",
    "https://i.imgur.com/Q6UEuJ7.jpeg",
    "https://i.imgur.com/lfoClaO.jpeg"
  ],
  "INSPIRAÇÕES": [
    "https://i.imgur.com/lFzJvgL.jpeg",
    "https://i.imgur.com/C7qx2kb.jpeg",
    "https://i.imgur.com/s5snaij.jpeg",
    "https://i.imgur.com/b1FEpJQ.jpeg",
    "https://i.imgur.com/AujQ1ed.jpeg",
    "https://i.imgur.com/vMlsBbU.jpeg",
    "https://i.imgur.com/tppTLOm.jpeg",
    "https://i.imgur.com/Vy8xHHR.jpeg",
    "https://i.imgur.com/1ZRqlAr.jpeg",
    "https://i.imgur.com/3wMtOEq.jpeg",
    "https://i.imgur.com/JJr9wfd.jpeg",
    "https://i.imgur.com/SgKTEn2.jpeg",
    "https://i.imgur.com/ll1Uzz0.jpeg"
  ]
};

const FILTERS = ["RESULTADOS", "INSPIRAÇÕES"];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("RESULTADOS");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0F0F0F] font-sans overflow-x-hidden">
      {/* Sticky Header */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-[#0F0F0F]/90 backdrop-blur-md py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="text-2xl font-display font-black tracking-tighter text-white hover:text-brand transition-colors">
            TEVO<span className="text-brand">.</span>INK
          </a>
          
          <div className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-wide uppercase">
            <a href="#portfolio" className="hover:text-brand transition-colors">Portfólio</a>
            <a href="#processo" className="hover:text-brand transition-colors">Processo</a>
            <a href="#sobre" className="hover:text-brand transition-colors">O Artista</a>
            <a href="#faq" className="hover:text-brand transition-colors">Dúvidas</a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="no-referrer"
              className="bg-brand text-black px-6 py-2.5 rounded-full font-bold flex items-center gap-2 glow-green hover:scale-105 transition-transform"
            >
              <MessageCircle size={18} />
              AGENDAR AGORA
            </a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0F0F0F] flex flex-col items-center justify-center space-y-10 text-2xl font-display"
          >
            <a href="#portfolio" onClick={() => setIsMenuOpen(false)} className="hover:text-brand">PORTFÓLIO</a>
            <a href="#processo" onClick={() => setIsMenuOpen(false)} className="hover:text-brand">PROCESSO</a>
            <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="hover:text-brand">O ARTISTA</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)} className="hover:text-brand">DÚVIDAS</a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="no-referrer"
              className="bg-brand text-black px-8 py-4 rounded-full text-lg font-bold flex items-center gap-2"
            >
              <MessageCircle size={24} />
              WHATSAPP
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 hero-mask">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-50 contrast-125"
          >
            <source src="https://i.imgur.com/TWolDl7.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 mb-6 border border-brand/30 rounded-full text-brand text-xs font-bold tracking-[0.2em] uppercase bg-brand/5 backdrop-blur-sm">
              Premium Tattoo Experience
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-black leading-tight mb-8 tracking-tighter">
              A ARTE QUE <br />
              <span className="text-gradient">TE DEFINE.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light">
              Especialista em <span className="text-white font-medium">Fineline & Blackwork</span> customizado. Designs exclusivos criados para contar a sua história única.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="no-referrer"
                className="w-full sm:w-auto bg-brand text-black px-10 py-5 rounded-full font-black text-lg flex items-center justify-center gap-3 glow-green hover:scale-105 transition-all"
              >
                <MessageCircle size={22} />
                ORÇAMENTO GRÁTIS
              </a>
              <a 
                href="#portfolio"
                className="w-full sm:w-auto border border-white/20 hover:border-brand/50 hover:bg-white/5 transition-all px-10 py-5 rounded-full font-bold text-lg"
              >
                VER PORTFÓLIO
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Authority Stats */}
      <section className="py-12 bg-white/5 border-y border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Tattoos Realizadas", val: "500+", icon: Sparkles },
              { label: "Anos de Arte", val: "05+", icon: Clock },
              { label: "Higiene Nível #1", val: "100%", icon: ShieldCheck },
              { label: "Clientes Felizes", val: "99%", icon: Star },
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left flex flex-col items-center md:items-start">
                <stat.icon className="text-brand mb-4" size={24} />
                <h3 className="text-3xl font-display font-black text-white">{stat.val}</h3>
                <p className="text-xs uppercase tracking-widest text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-[#0F0F0F]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-black mb-4">PORTFÓLIO</h2>
              <p className="text-white/60 max-w-md">Cada traço é único. Navegue pelos estilos de Fineline e Blackwork custom more.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    activeFilter === filter 
                      ? "bg-brand text-black" 
                      : "bg-white/5 border border-white/10 text-white/50 hover:border-brand/40"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {PORTFOLIO_DATA[activeFilter as keyof typeof PORTFOLIO_DATA].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group relative aspect-square overflow-hidden rounded-2xl bg-white/5"
              >
                <img 
                  src={img} 
                  alt={`Tattoo by Tevo Ink ${i}`} 
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <a 
                    href={WHATSAPP_LINK} 
                    target="_blank"
                    rel="no-referrer"
                    className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase py-3 rounded-lg text-center hover:bg-brand hover:text-black transition-all"
                  >
                    Solicitar Estudo Similar
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a 
              href="https://instagram.com/tevo.ink" 
              target="_blank"
              rel="no-referrer"
              className="inline-flex items-center gap-2 text-white/60 hover:text-brand transition-colors font-bold uppercase tracking-widest text-sm"
            >
              <Instagram size={20} />
              Ver Trabalho Diário no Instagram
            </a>
          </div>
        </div>
      </section>

      {/* About The Artist */}
      <section id="sobre" className="py-24 bg-white/5 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute inset-0 bg-brand/20 blur-[100px] rounded-full" />
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              >
                <img 
                  src="https://i.imgur.com/tBK9Qse.jpeg" 
                  alt="Tevo Ink Portrait" 
                  className="w-full grayscale hover:grayscale-0 transition-all duration-700" 
                />
              </motion.div>
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-brand text-xs font-bold uppercase tracking-[0.3em] mb-4 block">O Arquiteto da Pele</span>
              <h2 className="text-4xl md:text-7xl font-display font-black mb-8 italic">TEVO INK</h2>
              <p className="text-lg md:text-xl text-white/70 mb-8 font-light leading-relaxed">
                Apaixonado pela arte que vive na pele. Com mais de 5 anos de experiência e centenas de histórias marcadas, Tevo é referência em <span className="text-white font-medium">Fineline de alto contraste</span> e <span className="text-white font-medium">Blackwork Geométrico</span> em Florianópolis.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                    <Award className="text-brand" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1 uppercase text-sm tracking-tighter">Estilos Premium</h4>
                    <p className="text-white/40 text-xs">Foco absoluto em precisão e durabilidade do traço.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                    <ShieldCheck className="text-brand" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1 uppercase text-sm tracking-tighter">Higiene Certificada</h4>
                    <p className="text-white/40 text-xs">Materiais 100% descartáveis e ambiente asséptico.</p>
                  </div>
                </div>
              </div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="no-referrer"
                className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-black hover:bg-brand transition-all uppercase tracking-widest"
              >
                Conversar com Tevo
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="processo" className="py-24">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-black mb-4">COMO FUNCIONA</h2>
          <p className="text-white/60">Do primeiro contato à obra finalizada: um processo pensado na sua segurança.</p>
        </div>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { 
                step: "01", 
                title: "Consulta", 
                desc: "Conversamos via WhatsApp para alinhar sua ideia e orçamento.",
                icon: MessageCircle
              },
              { 
                step: "02", 
                title: "Design", 
                desc: "Criação de um sketch exclusivo baseado na sua anatomia.",
                icon: Sparkles
              },
              { 
                step: "03", 
                title: "Reserva", 
                desc: "Agendamento da sessão com data e horário confirmados.",
                icon: Clock
              },
              { 
                step: "04", 
                title: "A Tattoo", 
                desc: "Sessão segura e higiênica em estúdio certificado.",
                icon: ShieldCheck
              }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-brand/40 transition-all group text-center">
                <div className="text-brand font-display font-black text-3xl mb-6 opacity-30 group-hover:opacity-100 transition-opacity">
                  {item.step}
                </div>
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="text-white group-hover:text-brand transition-colors" size={28} />
                </div>
                <h3 className="text-xl font-display font-black mb-4 uppercase tracking-tighter">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-black mb-4 tracking-tighter">O QUE DIZEM</h2>
          <p className="text-white/60 text-lg italic">"Tattoos são eternas, a confiança também."</p>
        </div>
        <div className="container mx-auto px-6 overflow-x-auto pb-10 flex gap-8 no-scrollbar">
          {[
            { name: "Ana Clara", age: 24, text: "O traço do Tevo é impecável. Minha fineline ficou perfeita mesmo após cicatrizada!", tattoo: PORTFOLIO_DATA.RESULTADOS[0] },
            { name: "Bruno Silva", age: 31, text: "Atendimento diferenciado. Ele realmente se importa com o significado de cada desenho.", tattoo: PORTFOLIO_DATA.RESULTADOS[1] },
            { name: "Mariana Costa", age: 28, text: "O estúdio é extremamente limpo e ele me deixou super segura durante todo o processo.", tattoo: PORTFOLIO_DATA.RESULTADOS[2] },
            { name: "Ricardo Mendes", age: 29, text: "Melhor blackwork de Floripa. Trabalho de artista mesmo, super recomendo.", tattoo: PORTFOLIO_DATA.RESULTADOS[3] },
          ].map((item, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[400px] bg-[#0F0F0F] rounded-3xl p-8 border border-white/10 relative overflow-hidden group">
              <div className="flex items-center gap-1 text-brand mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-lg text-white/80 italic mb-8 relative z-10 leading-relaxed">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden grayscale border border-brand/20">
                  <img src={item.tattoo} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{item.name}, {item.age}</h4>
                  <p className="text-white/40 text-xs uppercase tracking-widest font-medium">Cliente Tevo.Ink</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-black mb-4">FAQ</h2>
            <p className="text-white/60 uppercase text-xs tracking-[0.4em]">Perguntas Frequentes</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "Qual o valor inicial da tattoo?", a: "Nossas sessões começam a partir de R$ 350. O valor final depende do tamanho, complexidade do design e local do corpo." },
              { q: "Precisa pagar sinal para agendar?", a: "Sim, solicitamos um depósito antecipado (sinal) para reserva de horário, que é integralmente descontado do valor total da sua tattoo." },
              { q: "E se eu quiser um desenho exclusivo?", a: "Tevo trabalha apenas com designs exclusivos. Com base na sua ideia, ele cria uma arte única feita especificamente para você." },
              { q: "Dói muito fazer tatuagem?", a: "A dor é subjetiva e varia conforme o local. Tevo utiliza técnicas que minimizam o trauma na pele, tornando a experiência o mais confortável possível." },
              { q: "Como cuido da minha tattoo nova?", a: "Você receberá um guia completo de cuidados pós-tattoo no dia da sessão, além de podermos tirar dúvidas pelo WhatsApp a qualquer momento." },
              { q: "Vocês fazem cobertura (cover-up)?", a: "Sim! Porém é necessário uma avaliação presencial ou via fotos nítidas da tattoo antiga para analisarmos a viabilidade." },
            ].map((item, i) => (
              <details key={i} className="group bg-white/5 rounded-2xl border border-white/10 overflow-hidden transition-all">
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-white/5 transition-colors list-none">
                  <span className="font-bold pr-6 uppercase tracking-tighter">{item.q}</span>
                  <div className="text-brand transition-transform group-open:rotate-180">
                    <ChevronDown size={20} />
                  </div>
                </summary>
                <div className="p-6 pt-0 text-white/50 text-sm leading-relaxed border-t border-white/5 mt-2">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand/5 backdrop-blur-3xl" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-display font-black mb-10 tracking-tighter leading-none">
              PRONTO PARA <br />
              SUA TATTOO <span className="text-brand italic">ÚNICA?</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="no-referrer"
                className="w-full sm:w-auto bg-brand text-black px-12 py-6 rounded-full font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-brand/20 hover:scale-105 transition-all"
              >
                <MessageCircle size={24} />
                AGENDAR VIA WHATSAPP
              </a>
              <a 
                href="https://instagram.com/tevo.ink"
                target="_blank"
                rel="no-referrer"
                className="w-full sm:w-auto border border-white/20 hover:bg-white/5 px-12 py-6 rounded-full font-black text-xl flex items-center justify-center gap-3 transition-all"
              >
                <Instagram size={24} />
                INSTAGRAM
              </a>
            </div>
            <p className="mt-12 text-white/40 uppercase tracking-[0.3em] text-xs font-medium">Vagas limitadas para esta semana</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <a href="#" className="text-3xl font-display font-black tracking-tighter mb-8 block hover:text-brand transition-colors">
                TEVO<span className="text-brand">.</span>INK
              </a>
              <p className="text-white/40 text-sm leading-relaxed mb-6">
                Redefinindo a estética do underground em Florianópolis. Fine line e Blackwork que transparecem sua essência.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/tevo.ink" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Instagram size={18} />
                </a>
                <a href={WHATSAPP_LINK} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand hover:text-black transition-all">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-black mb-6 text-sm uppercase tracking-widest text-brand">Links</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li><a href="#portfolio" className="hover:text-white transition-colors">Portfólio</a></li>
                <li><a href="#processo" className="hover:text-white transition-colors">Processo</a></li>
                <li><a href="#sobre" className="hover:text-white transition-colors">O Artista</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-black mb-6 text-sm uppercase tracking-widest text-brand">Localização</h4>
              <div className="text-sm text-white/50 space-y-4">
                <p className="flex items-start gap-2 italic">
                  <MapPin className="text-brand shrink-0" size={18} />
                  Centro Comercial Trindade<br />
                  R. Lauro Linhares, 820<br />
                  Florianópolis - SC, 88036-002
                </p>
                <a 
                  href="https://goo.gl/maps/xyz" 
                  target="_blank" 
                  rel="no-referrer"
                  className="inline-flex items-center gap-1 text-white border-b border-white/20 hover:border-brand transition-all pb-0.5 text-xs font-bold uppercase tracking-widest"
                >
                  Abrir no Maps <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display font-black mb-6 text-sm uppercase tracking-widest text-brand">Horários</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li className="flex justify-between">
                  <span>Seg - Sex</span>
                  <span className="text-white">10h — 20h</span>
                </li>
                <li className="flex justify-between">
                  <span>Sábado</span>
                  <span className="text-white">10h — 16h</span>
                </li>
                <li className="flex justify-between text-brand/50">
                  <span>Domingo</span>
                  <span>Fechado</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/30 text-xs font-medium uppercase tracking-[0.2em]">
              &copy; 2026 TEVO INK &bull; ARTE PREMIUM NA PELE
            </p>
            <div className="flex gap-4 items-center">
              <CircleCheck className="text-brand" size={14} />
              <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Estúdio Licenciado</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Mobile Button */}
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: scrolled ? 1 : 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={WHATSAPP_LINK}
        target="_blank"
        rel="no-referrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-brand text-black rounded-full shadow-2xl flex items-center justify-center glow-green md:hidden"
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  );
}

// Custom styles for hiding scrollbar but keeping scroll functionality
const style = document.createElement("style");
style.innerHTML = `
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
document.head.appendChild(style);

