import { useState, useEffect, useRef } from "react";
import { Star, Users, Award, Calendar } from "lucide-react";
import { motion } from "motion/react";

export default function Stats() {
  const [counts, setCounts] = useState({ eval: 0, students: 0, years: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Counter triggers
          const duration = 1500; // ms
          const stepTime = 16;   // ~60fps
          const steps = duration / stepTime;

          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep += 1;
            const progress = currentStep / steps;
            
            // Ease out quad
            const easeProgress = progress * (2 - progress);

            setCounts({
              eval: Math.round(easeProgress * 215),
              students: Math.round(easeProgress * 1000),
              years: Math.round(easeProgress * 10),
            });

            if (currentStep >= steps) {
              clearInterval(timer);
              setCounts({ eval: 215, students: 1000, years: 10 });
            }
          }, stepTime);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  const statItems = [
    {
      id: "eval",
      value: counts.eval,
      suffix: "+",
      label: "Avaliações Positivas",
      icon: Star,
      iconColor: "text-amber-400 fill-amber-400/20",
      description: "Média 4,7 ⭐ no Google Reviews",
    },
    {
      id: "students",
      value: counts.students,
      suffix: "+",
      label: "Alunos Atendidos",
      icon: Users,
      iconColor: "text-amber-400",
      description: "Metas batidas e vidas mudadas",
    },
    {
      id: "years",
      value: counts.years,
      suffix: "+",
      label: "Anos Transformando Vidas",
      icon: Award,
      iconColor: "text-amber-400",
      description: "Tradição em Itapetininga-SP",
    },
    {
      id: "schedule",
      isCustomText: true,
      textValue: "Segunda a Sábado",
      label: "Atendimento Diferenciado",
      icon: Calendar,
      iconColor: "text-amber-400",
      description: "Veja os horários completos abaixo",
    },
  ];

  return (
    <div ref={sectionRef} className="relative z-10 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-zinc-950/80 border border-zinc-900 rounded-3xl p-6 sm:p-8 backdrop-blur-md gold-glow">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-zinc-900/50 transition-colors group"
            >
              <div className="p-3.5 bg-zinc-900 rounded-xl border border-zinc-800 text-amber-400 flex items-center justify-center group-hover:border-amber-400/30 transition-colors">
                <Icon className={`h-6 w-6 ${item.iconColor}`} />
              </div>

              <div className="flex flex-col">
                <span className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-none">
                  {item.isCustomText ? (
                    <span className="text-xl sm:text-2xl font-bold text-amber-400">{item.textValue}</span>
                  ) : (
                    <>
                      {item.value}
                      <span className="text-amber-400">{item.suffix}</span>
                    </>
                  )}
                </span>
                <span className="text-zinc-200 text-sm font-semibold mt-1">{item.label}</span>
                <span className="text-zinc-500 text-xs mt-0.5">{item.description}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
