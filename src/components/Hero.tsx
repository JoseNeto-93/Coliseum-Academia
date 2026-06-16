import { MouseEvent } from "react";
import { Play, MessageCircle, ArrowDown } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const handleScrollToPlans = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const plansSection = document.getElementById("planos");
    if (plansSection) {
      plansSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20"
    >
      {/* Premium Background Parallax & Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920"
            alt="Atleta treinando e superando limites na Coliseum Academia"
            className="w-full h-full object-cover object-center opacity-40 scale-105 select-none"
            referrerPolicy="no-referrer"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-zinc-950/70" />
      </div>

      {/* Decorative Golden Ambient Backlights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-60 sm:w-96 h-60 sm:h-96 rounded-full bg-amber-500/10 blur-[80px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-60 sm:w-96 h-60 sm:h-96 rounded-full bg-amber-600/10 blur-[80px] sm:blur-[120px] pointer-events-none" />

      {/* Foreground Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Upper Micro-Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            A ACADEMIA PREMIUM DE ITAPETININGA
          </div>

          {/* Master Heading */}
          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none uppercase mb-6 max-w-4xl">
            Transforme Seu Corpo, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 font-extrabold relative">
              Supere Seus Limites
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-zinc-300 text-base sm:text-lg md:text-xl font-normal max-w-2xl px-2 leading-relaxed mb-10">
            Treine em uma academia moderna, equipada e preparada para ajudar você a conquistar seus objetivos. Da musculação ao alto rendimento, o seu templo de ferro em Itapetininga.
          </p>

          {/* Buttons CTA Container */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md px-4">
            <a
              href="#planos"
              onClick={handleScrollToPlans}
              className="w-full sm:w-auto bg-amber-400 hover:bg-amber-500 text-black font-bold text-base px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 gold-glow hover:gold-glow-strong hover:-translate-y-0.5 active:translate-y-0"
              id="hero-cta-planos"
            >
              <Play className="h-5 w-5 fill-black text-black" />
              <span>Começar Agora</span>
            </a>

            <a
              href="https://wa.me/5515997678688?text=Olá! Vi o site da Coliseum e quero saber mais sobre os planos e horários."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-850 text-white font-semibold text-base px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              id="hero-cta-whatsapp"
            >
              <MessageCircle className="h-5 w-5 text-emerald-400 fill-emerald-500/20" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </motion.div>

        {/* Floating dynamic credentials list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-4xl mx-auto border-t border-zinc-900 pt-8"
        >
          <div className="flex flex-col items-center md:items-start md:text-left">
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-widest mb-1">Estrutura</span>
            <span className="text-white text-sm font-bold">100% Climatizada</span>
          </div>
          <div className="flex flex-col items-center md:items-start md:text-left">
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-widest mb-1">Localização</span>
            <span className="text-white text-sm font-bold">Vila Nastri, Itapetininga</span>
          </div>
          <div className="flex flex-col items-center md:items-start md:text-left">
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-widest mb-1">Equipe</span>
            <span className="text-white text-sm font-bold">Mestres & Graduados</span>
          </div>
          <div className="flex flex-col items-center md:items-start md:text-left">
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-widest mb-1">Resultados</span>
            <span className="text-amber-400 text-sm font-black">Planos Recomendados ⭐</span>
          </div>
        </motion.div>

        {/* Scroll indicator banner */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-zinc-400 text-[10px] uppercase font-mono tracking-widest">Descubra mais</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4 text-amber-400" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
