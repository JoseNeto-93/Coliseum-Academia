import { Check, Star } from "lucide-react";
import { motion } from "motion/react";
import { PLANS } from "../data";

export default function Plans() {
  const getWhatsAppLink = (planName: string) => {
    const baseMessage = `Olá! Vi o site da Coliseum Academia e gostaria de saber as condições de adesão e me matricular no *${planName}*.`;
    return `https://wa.me/5515997678688?text=${encodeURIComponent(baseMessage)}`;
  };

  return (
    <section id="planos" className="relative py-24 sm:py-32 bg-zinc-950 overflow-hidden">
      {/* Lights in the backdrop */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-amber-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-zinc-900 border border-zinc-800 px-3.5 py-1.5 rounded-full">
            TARIFAS EXCLUSIVAS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase mt-4 mb-6">
            Nossos Planos de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 font-extrabold">
              Treino & Evolução
            </span>
          </h2>
          <p className="text-zinc-400 text-base max-w-2xl mx-auto leading-relaxed">
            Escolha o plano ideal para a sua rotina e comece a treinar hoje mesmo. Garantimos transparência sem taxas de manutenção abusivas.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PLANS.map((plan, index) => {
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-b from-zinc-900 to-zinc-90 w-full border-2 border-amber-400 md:-translate-y-4 gold-glow-strong z-20"
                    : "bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 z-10"
                }`}
              >
                {/* Popular Visual Badging */}
                {plan.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-amber-400 text-black text-xs font-black uppercase tracking-widest py-1.5 px-4 rounded-full flex items-center gap-1.5 shadow-md">
                    <Star className="h-3.5 w-3.5 fill-black font-bold" />
                    RECOMENDADO
                  </div>
                )}

                {/* Plan Content */}
                <div>
                  
                  {/* Tag and Name */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs uppercase tracking-wider font-mono font-bold text-amber-400 px-2 py-1 rounded bg-amber-400/10">
                      {plan.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black font-display text-white uppercase tracking-tight mb-2">
                    {plan.name}
                  </h3>

                  <p className="text-zinc-400 text-xs min-h-[36px] mb-6">
                    {plan.description}
                  </p>

                  {/* Price Layer */}
                  <div className="mb-6 flex items-baseline gap-1.5 border-b border-zinc-800/80 pb-6">
                    <span className="text-zinc-400 text-sm font-semibold">a partir de</span>
                    <span className="text-4xl sm:text-5xl font-black font-display text-white tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-zinc-400 text-sm">/{plan.period}</span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-4 mb-8">
                    <p className="text-white text-xs font-bold uppercase tracking-wider mb-2">VANTAGENS INCLUSAS:</p>
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <div className="mt-1 flex-shrink-0 bg-amber-400/10 border border-amber-400/20 text-amber-400 p-0.5 rounded">
                          <Check className="h-3.5 w-3.5 font-bold" />
                        </div>
                        <span className="text-zinc-300 text-sm leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Savings or Action Footer */}
                <div className="mt-auto">
                  {plan.savings && (
                    <p className="text-amber-400/95 text-xs font-bold font-mono tracking-wide text-center bg-amber-400/5 border border-amber-400/15 py-2 px-3 rounded-xl mb-4">
                      {plan.savings}
                    </p>
                  )}

                  <a
                    href={getWhatsAppLink(plan.name)}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full py-4 px-6 rounded-xl font-bold text-center block transition-all duration-300 transform active:scale-[0.98] ${
                      plan.popular
                        ? "bg-amber-400 hover:bg-amber-500 text-black shadow-lg shadow-amber-400/10"
                        : "bg-zinc-800 hover:bg-zinc-700 text-white"
                    }`}
                    id={`plan-cta-${plan.id}`}
                  >
                    Fazer Matrícula
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>



      </div>
    </section>
  );
}
