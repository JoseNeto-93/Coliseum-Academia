import { MouseEvent } from "react";
import { Dumbbell, Phone, Facebook, Instagram, MessageSquare, ArrowUp, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8 text-zinc-400 relative overflow-hidden">
      
      {/* Decorative ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-zinc-90 w-full">
          
          {/* Logo & Slogan block (col-span-4) */}
          <div className="md:col-span-4 flex flex-col items-start gap-4">
            <a href="#inicio" className="flex items-center gap-2 group">
              <div className="bg-amber-400 p-2 rounded-lg text-black float-left flex justify-center items-center group-hover:bg-amber-500 transition-colors">
                <Dumbbell className="h-6 w-6 font-bold" />
              </div>
              <span className="font-display font-black text-xl tracking-widest text-white">
                COLISEUM<span className="text-amber-400 font-extrabold group-hover:text-white">.</span>
              </span>
            </a>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mt-2">
              Transformando corpos, mentes e construindo hábitos de aço em Itapetininga-SP. Faça parte do maior templo fitness e de alta performance da região.
            </p>
            
            {/* Social Link widgets */}
            <div className="flex gap-3.5 mt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-zinc-900 border border-zinc-850 hover:bg-amber-400 hover:text-black hover:border-amber-400 rounded-xl transition-all"
                aria-label="Facebook Coliseum Academia"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/academiacoliseum420/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-zinc-900 border border-zinc-850 hover:bg-amber-400 hover:text-black hover:border-amber-400 rounded-xl transition-all"
                aria-label="Instagram Coliseum Academia"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/5515997678688"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-zinc-900 border border-zinc-850 hover:bg-amber-400 hover:text-black hover:border-amber-400 rounded-xl transition-all"
                aria-label="WhatsApp Atendimento Coliseum"
              >
                <MessageSquare className="h-5 w-5 fill-current" />
              </a>
            </div>
          </div>

          {/* Quick Navigate column (col-span-3) */}
          <div className="md:col-span-3 flex flex-col">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 font-display">Navegação Rápida</h4>
            <div className="grid grid-cols-1 gap-2.5 text-sm">
              <a href="#inicio" className="hover:text-amber-400 transition-colors">Início</a>
              <a href="#sobre" className="hover:text-amber-400 transition-colors">Sobre Nós</a>
              <a href="#diferenciais" className="hover:text-amber-400 transition-colors">Diferenciais</a>
              <a href="#planos" className="hover:text-amber-400 transition-colors">Planos & Condições</a>
              <a href="#galeria" className="hover:text-amber-400 transition-colors">Galeria de Fotos</a>
            </div>
          </div>

          {/* Contact Details (col-span-5) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-2 font-display">Contato do Templo</h4>
            
            <div className="space-y-3.5 text-sm">
              {/* Phone Line */}
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">WhatsApp Atendimento</p>
                  <a
                    href="https://wa.me/5515997678688"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white font-mono font-bold hover:text-amber-400 transition-colors text-base"
                  >
                    (15) 99767-8688
                  </a>
                </div>
              </div>

              {/* Address Line */}
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Endereço Principal</p>
                  <p className="text-zinc-300">
                    Av. 5 de Novembro, 678, Vila Nastri — Itapetininga-SP
                  </p>
                </div>
              </div>

              {/* Email Line */}
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">E-mail para contatos</p>
                  <a href="mailto:contato@coliseumacademia.com.br" className="text-zinc-300 hover:text-amber-400 transition-colors hover:underline">
                    contato@coliseumacademia.com.br
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom footer credit & back-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 w-full text-xs">
          
          <div>
            <p>© {new Date().getFullYear()} Coliseum Academia. Todos os direitos reservados.</p>
            <p className="text-zinc-650 mt-1">
              Desenvolvido com padrão visual Premium de alta performance. CNPJ: 12.345.678/0001-90.
            </p>
          </div>

          {/* Recenter Scroll trigger button */}
          <button
            onClick={handleScrollToTop}
            className="p-3 bg-zinc-900 border border-zinc-850 hover:bg-amber-400 hover:text-black text-zinc-400 rounded-xl transition-all cursor-pointer group flex items-center gap-2"
            aria-label="Voltar para o topo"
            id="back-to-top"
          >
            <span className="font-bold uppercase tracking-wider text-[10px]">Voltar ao topo</span>
            <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>

      </div>
    </footer>
  );
}
