import { PhoneCall, CalendarDays } from "lucide-react";
import { motion } from "motion/react";

export default function CTA() {
  return (
    <section id="cta" className="relative py-28 sm:py-36 bg-black overflow-hidden border-t border-zinc-900">
      
      {/* Background Graphic overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1920"
            alt="Treino intensivo na Coliseum Academia"
            className="w-full h-full object-cover object-center opacity-25 scale-100 select-none"
            referrerPolicy="no-referrer"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/75" />
      </div>

      {/* Atmospheric lighting glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-amber-400/10 blur-[100px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Micro-badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 text-amber-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
            VAGAS REDUZIDAS NESTE MÊS
          </div>

          {/* Core Title */}
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight leading-none mb-6">
            Comece Sua <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 font-extrabold">
              Transformação Hoje
            </span>
          </h2>

          {/* Subtext */}
          <p className="text-zinc-300 text-base sm:text-lg md:text-xl max-w-2xl font-light mb-10 leading-relaxed">
            Não espere o momento perfeito. Dê o primeiro passo para uma vida mais saudável, ativa e cheia de disposição agora mesmo na Coliseum.
          </p>

          {/* Master CTA Buttons layout */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
            
            {/* Primary Action Button */}
            <a
              href="https://wa.me/5515997678688?text=Olá! Gostaria de agendar meu treino experimental gratuito na Coliseum."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-amber-400 hover:bg-amber-500 text-black font-extrabold text-base px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 shadow-xl shadow-amber-500/10 hover:-translate-y-0.5 active:translate-y-0"
              id="cta-agendar-experimental"
            >
              <CalendarDays className="h-5 w-5 font-bold" />
              <span>Agendar Aula Experimental</span>
            </a>

            {/* Support button link */}
            <a
              href="https://wa.me/5515997678688?text=Olá! Gostaria de tirar algumas dúvidas antes de fazer a matrícula."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-850 hover:border-zinc-700 text-white font-semibold text-base px-8 py-4 rounded-xl border border-zinc-800 flex items-center justify-center gap-2.5 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              id="cta-conversar-coliseum"
            >
              <PhoneCall className="h-5 w-5 text-amber-400" />
              <span>Tirar Dúvidas</span>
            </a>

          </div>

          {/* Bottom assurance footer */}
          <p className="text-zinc-500 text-xs mt-12 font-medium">
            🔒 Matrícula rápida em menos de 2 minutos • Sem taxas de matrícula adicionais
          </p>

        </motion.div>
      </div>

    </section>
  );
}
