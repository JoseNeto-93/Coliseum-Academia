import { ComponentType } from "react";
import { Dumbbell, UserCheck, Flame, TrendingUp, Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { DIFFERENTIALS } from "../data";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Dumbbell: Dumbbell,
  UserCheck: UserCheck,
  Flame: Flame,
  TrendingUp: TrendingUp,
  Clock: Clock,
  MapPin: MapPin,
};

export default function Differentials() {
  return (
    <section id="diferenciais" className="relative py-24 sm:py-32 bg-zinc-950 overflow-hidden">
      {/* Decorative Grid Mesh or ambient blur */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 right-10 w-80 h-80 rounded-full bg-zinc-900/50 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-zinc-900/80 px-3 py-1.5 border border-zinc-800 rounded-full">
            DIFERENCIAIS EXCLUSIVOS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase mt-4 mb-6">
            Por que escolher a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 font-extrabold">
              Coliseum Academia?
            </span>
          </h2>
          <p className="text-zinc-400 text-base max-w-2xl mx-auto leading-relaxed">
            Oferecemos uma experiência autêntica de treino de alta performance, aliando tecnologia ao atendimento próximo que faz a diferença real no seu dia a dia.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DIFFERENTIALS.map((diff, index) => {
            const IconComponent = iconMap[diff.iconName] || Dumbbell;
            return (
              <motion.div
                key={diff.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative bg-zinc-900/50 border border-zinc-900 rounded-2xl p-6 sm:p-8 hover:bg-zinc-900 hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Background glow when hovered */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Icon wrap */}
                  <div className="mb-6 inline-flex p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-colors duration-350 shadow-inner group-hover:gold-glow">
                    <IconComponent className="h-6 w-6 font-bold" />
                  </div>

                  {/* Title */}
                  <h3 className="text-white text-xl font-bold font-display group-hover:text-amber-400 transition-colors uppercase tracking-tight mb-3">
                    {diff.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4 group-hover:text-zinc-300 transition-colors">
                    {diff.description}
                  </p>
                </div>

                {/* Aesthetic bottom detail */}
                <div className="w-10 h-1 bg-zinc-800 group-hover:bg-amber-400 rounded-full transition-colors duration-300 mt-2" />
              </motion.div>
            );
          })}
        </div>

        {/* Embedded banner about community */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 sm:mt-24 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 p-8 sm:p-12 text-center relative overflow-hidden"
        >
          {/* Glowing back lights */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-40 bg-amber-400/10 blur-[80px] pointer-events-none" />

          <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-4 relative z-10">
            PRONTO PARA SENTIR A DIRETRIZ COLISEUM NA PELE?
          </h3>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto mb-8 relative z-10 leading-relaxed">
            Nossa equipe está capacitada para acolher qualquer nível físico, garantindo que você performe cada exercício com absoluta precisão e total motivação.
          </p>
          <a
            href="https://wa.me/5515997678688?text=Olá! Quero agendar uma aula experimental grátis para conhecer a infraestrutura."
            target="_blank"
            rel="noreferrer"
            className="inline-flex bg-amber-400 hover:bg-amber-500 text-black font-bold px-8 py-3.5 rounded-full transition-all duration-300 hover:gold-glow"
          >
            Agendar Aula Experimental Grátis
          </a>
        </motion.div>
      </div>
    </section>
  );
}
