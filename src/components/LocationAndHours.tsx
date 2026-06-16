import { MapPin, Clock, Calendar, Compass, Phone } from "lucide-react";
import { motion } from "motion/react";

export default function LocationAndHours() {
  const schedule = [
    { day: "Segunda-feira", hours: "06:00 às 23:00", isSpecial: false },
    { day: "Terça-feira", hours: "06:00 às 23:00", isSpecial: false },
    { day: "Quarta-feira", hours: "06:00 às 23:00", isSpecial: false },
    { day: "Quinta-feira", hours: "06:00 às 23:00", isSpecial: false },
    { day: "Sexta-feira", hours: "06:00 às 23:00", isSpecial: false },
    { day: "Sábado", hours: "09:00 às 14:00", isSpecial: true },
    { day: "Domingo", hours: "Fechado", isClosed: true },
  ];

  const mapQuery = "Av. 5 de Novembro, 678 - Vila Nastri, Itapetininga - SP, 18207-320";
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="localizacao" className="relative py-24 sm:py-32 bg-zinc-950 overflow-hidden">
      
      {/* Visual backdrop glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-zinc-900 border border-zinc-800 px-3.5 py-1.5 rounded-full">
            PLANEJE SUA VISITA
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase mt-4 mb-6">
            Onde Estamos & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 font-extrabold">
              Nossos Horários
            </span>
          </h2>
          <p className="text-zinc-400 text-base max-w-2xl mx-auto leading-relaxed">
            Estamos localizados em uma área nobre de Itapetininga, com fácil acesso e instalações de altíssimo padrão para o seu conforto.
          </p>
        </div>

        {/* Content Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Working Hours & Location Info (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            
            {/* Hour Sheet Card */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 sm:p-8 hover:border-zinc-800 transition-colors h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-amber-400 p-2.5 rounded-xl text-black">
                  <Clock className="h-5 w-5 font-bold" />
                </div>
                <h3 className="text-white text-lg font-bold font-display uppercase tracking-tight">Horários de Funcionamento</h3>
              </div>

              {/* Schedules lines */}
              <div className="space-y-3.5">
                {schedule.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between pb-3 border-b border-zinc-900 last:border-0 last:pb-0 ${
                      item.isClosed
                        ? "text-zinc-500"
                        : item.isSpecial
                        ? "text-amber-400 font-semibold"
                        : "text-zinc-300"
                    }`}
                  >
                    <span className="text-sm font-medium">{item.day}</span>
                    <span className="text-sm font-mono">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Navigation Card */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 sm:p-8 hover:border-zinc-800 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-amber-400 shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>

                <div>
                  <h4 className="text-white text-base font-bold font-display uppercase tracking-tight mb-2">Coliseum Academia</h4>
                  <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                    Rua Av. 5 de Novembro, 678 <br />
                    Vila Nastri — Itapetininga - SP <br />
                    CEP: 18207-320
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://maps.google.com/?q=Av.+5+de+Novembro,+678+-+Vila+Nastri,+Itapetininga+-+SP"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-500 uppercase tracking-widest bg-amber-400/5 hover:bg-amber-400/10 border border-amber-400/10 px-4 py-2 rounded-xl transition-all"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      Abrir no GPS
                    </a>
                    
                    <a
                      href="https://wa.me/5515997678688"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white uppercase tracking-widest bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl transition-all"
                    >
                      <Phone className="h-3.5 w-3.5 fill-current" />
                      Suporte local
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Block: Embedded Interactive Map (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl overflow-hidden border border-zinc-900 h-[380px] lg:h-full min-h-[380px] gold-glow bg-zinc-900/10">
              
              {/* Embed Map Iframe */}
              <iframe
                title="Google Maps - Coliseum Academia"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(85%) contrast(110%)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Dark Ambient Overlaid Banner inside map frame */}
              <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/90 backdrop-blur-md border border-zinc-850 p-4 rounded-2xl flex items-center justify-between gap-4 pointer-events-none sm:pointer-events-auto">
                <div className="hidden sm:block">
                  <p className="text-white text-xs font-bold uppercase tracking-tight">Vila Nastri, Itapetininga</p>
                  <p className="text-zinc-400 text-[11px] mt-0.5">Estacionamento exclusivo em frente à academia.</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Av.+5+de+Novembro,+678+-+Vila+Nastri,+Itapetininga+-+SP"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-amber-400 hover:bg-amber-500 text-black font-bold text-xs uppercase tracking-wider py-2 px-4 rounded-xl flex items-center gap-1.5 transition-colors self-end sm:self-auto"
                >
                  <Compass className="h-3.5 w-3.5" />
                  Rota Rápida
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
