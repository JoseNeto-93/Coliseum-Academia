import { CheckCircle2, Award, Zap, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const characteristics = [
    {
      icon: Award,
      title: "Consistência e Qualidade",
      description: "Mais de uma década formando hábitos saudáveis e lapidando corpos em Itapetininga com credibilidade única.",
    },
    {
      icon: Zap,
      title: "Equipamentos de Biomecânica",
      description: "Aparelhos pensados do iniciante ao fisiculturista profissional, desenhados para reduzir o estresse articular.",
    },
    {
      icon: HeartHandshake,
      title: "Orientação Especializada",
      description: "Profissionais formados e focados em corrigir postura, orientar cargas e acompanhar cada etapa da sua evolução.",
    },
  ];

  return (
    <section id="sobre" className="relative py-24 sm:py-32 overflow-hidden bg-zinc-950">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-60 h-60 rounded-full bg-zinc-900/40 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Stunning Media Layer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Visual Frame */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] gold-glow border border-zinc-800">
              <picture>
                <img
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800"
                  alt="Pesos e pesos livres modernos na Coliseum Academia"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </picture>
              
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Live Info Card overlay inside image */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-zinc-950/90 backdrop-blur-md border border-zinc-900 flex gap-4 items-center">
                <div className="bg-amber-400 p-3 rounded-xl text-black">
                  <Award className="h-6 w-6 font-bold" />
                </div>
                <div>
                  <h4 className="text-white text-base font-bold">Estrutura de Referência</h4>
                  <p className="text-zinc-400 text-xs mt-0.5">O maior templo fitness de Itapetininga-SP.</p>
                </div>
              </div>
            </div>

            {/* Behind-glowing geometric accents */}
            <div className="absolute -bottom-4 -right-4 -z-10 w-full h-full border-2 border-dashed border-amber-500/20 rounded-3xl" />
          </motion.div>

          {/* Right Side: Text & Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col"
          >
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">CONHEÇA A COLISEUM</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase mb-6">
              A melhor estrutura para <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 font-extrabold">
                Conquistar Suas Metas
              </span>
            </h2>

            <p className="text-zinc-300 text-base leading-relaxed mb-6">
              A **Coliseum Academia** é o espaço ideal para quem busca saúde, condicionamento físico de excelência e resultados visíveis em Itapetininga. Combinamos uma infraestrutura de alto padrão com um atendimento dedicado para garantir que sua jornada de treino seja estimulante, eficiente e totalmente segura.
            </p>

            <p className="text-zinc-400 text-sm leading-relaxed mb-8">
              Acreditamos que treinar é mais do que levantar peso—é um estilo de vida focado em disciplina, força de vontade e evolução constante. Por isso, trazemos um ambiente motivador onde cada gota de suor aproxima você da sua melhor versão.
            </p>

            {/* Characteristics Checklist */}
            <div className="space-y-6">
              {characteristics.map((char, index) => {
                const CharIcon = char.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-amber-400">
                        <CharIcon className="h-5 w-5" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-white text-base font-semibold">{char.title}</h3>
                      <p className="text-zinc-400 text-sm mt-0.5">{char.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
