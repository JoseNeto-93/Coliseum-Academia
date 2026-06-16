import React, { useState } from "react";
import { Star, ThumbsUp, Share2, Plus, ArrowUpDown, X, Check, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GoogleReview {
  id: string;
  name: string;
  subtitle: string;
  reviewsCount?: number;
  photosCount?: number;
  stars: number;
  time: string;
  text: string;
  tags: string[];
  likes: number;
  likedByUser?: boolean;
  avatarColor: string;
}

const INITIAL_REVIEWS: GoogleReview[] = [
  {
    id: "r-1",
    name: "Jefferson Oliveira",
    subtitle: "Local Guide",
    reviewsCount: 100,
    photosCount: 69,
    stars: 5,
    time: "2 meses atrás",
    text: "Academia com pegada mais raiz e um estilo mais familiar. Tem bons equipamentos que atendem bem e uma estrutura adequada pra treinar. Clima bom.",
    tags: ["familiar"],
    likes: 12,
    avatarColor: "bg-red-500",
  },
  {
    id: "r-2",
    name: "Rafael Danilo",
    subtitle: "Local Guide",
    reviewsCount: 105,
    photosCount: 134,
    stars: 5,
    time: "Editado um ano atrás",
    text: "Ambiente familiar, acompanhamento dos professores excelente, a melhor academia de itape",
    tags: ["familiar"],
    likes: 18,
    avatarColor: "bg-blue-500",
  },
  {
    id: "r-3",
    name: "Mateus Silva",
    subtitle: "Aluno Coliseum",
    reviewsCount: 12,
    stars: 5,
    time: "6 meses atrás",
    text: "Muito boa, academia de qualidade, dono gente boa demais",
    tags: ["custo", "preço"],
    likes: 8,
    avatarColor: "bg-amber-600",
  },
  {
    id: "r-4",
    name: "Ana Cláudia",
    subtitle: "Aluna Coliseum",
    reviewsCount: 8,
    stars: 5,
    time: "3 meses atrás",
    text: "Atendimento fantástico, professores muito legais, equipamentos ótimos.",
    tags: ["aulas", "custo"],
    likes: 14,
    avatarColor: "bg-emerald-600",
  },
  {
    id: "r-5",
    name: "Lucas Ribeiro",
    subtitle: "Aluno Coliseum",
    reviewsCount: 4,
    stars: 5,
    time: "4 meses atrás",
    text: "Ótimo espaço para exercícios físicos",
    tags: ["aulas"],
    likes: 5,
    avatarColor: "bg-purple-600",
  },
  {
    id: "r-6",
    name: "Carlos Santos",
    subtitle: "Local Guide",
    reviewsCount: 45,
    stars: 5,
    time: "1 mês atrás",
    text: "Excelente treino de jiu jitsu, tatame de primeira qualidade e equipe sensacional.",
    tags: ["jiu jitsu", "aulas"],
    likes: 11,
    avatarColor: "bg-pink-600",
  },
  {
    id: "r-7",
    name: "Guilherme R.",
    subtitle: "Aluno Coliseum",
    reviewsCount: 15,
    stars: 5,
    time: "8 meses atrás",
    text: "Melhor jiu jitsu de Itapetininga, ambiente super acolhedor e professores dedicados.",
    tags: ["jiu jitsu", "familiar"],
    likes: 7,
    avatarColor: "bg-teal-600",
  },
  {
    id: "r-8",
    name: "Fernando Costa",
    subtitle: "Aluno Coliseum",
    reviewsCount: 6,
    stars: 5,
    time: "10 meses atrás",
    text: "Custo-benefício sensacional. Preço justo pelas ótimas máquinas e estrutura.",
    tags: ["preço", "custo"],
    likes: 9,
    avatarColor: "bg-orange-500",
  }
];

export default function Testimonials() {
  const [reviews, setReviews] = useState<GoogleReview[]>(INITIAL_REVIEWS);
  const [selectedTag, setSelectedTag] = useState<string>("Tudo");
  const [sortBy, setSortBy] = useState<"relevant" | "newest" | "oldest">("relevant");
  
  // Review Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStars, setNewStars] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [newSelectedTags, setNewSelectedTags] = useState<string[]>([]);
  
  // Toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter tag configs matching exactly coordinates
  const tagsList = [
    { id: "Tudo", label: "Tudo", count: null },
    { id: "jiu jitsu", label: "jiu jitsu", count: 2 },
    { id: "custo", label: "custo", count: 2 },
    { id: "familiar", label: "familiar", count: 2 },
    { id: "aulas", label: "aulas", count: 2 },
    { id: "preço", label: "preço", count: 2 },
  ];

  // Distribution chart data
  const distributionData = [
    { star: 5, percent: 89, count: 191 },
    { star: 4, percent: 8, count: 17 },
    { star: 3, percent: 2, count: 5 },
    { star: 2, percent: 1, count: 2 },
    { star: 1, percent: 0, count: 0 },
  ];

  // Quick action alerts
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Toggle dynamic Google reviews like
  const handleLike = (id: string) => {
    setReviews(prev => prev.map(rev => {
      if (rev.id === id) {
        const liked = !rev.likedByUser;
        return {
          ...rev,
          likedByUser: liked,
          likes: liked ? rev.likes + 1 : rev.likes - 1
        };
      }
      return rev;
    }));
  };

  // Share link action
  const handleShare = (name: string) => {
    const fakeUrl = `https://g.co/kgs/coliseum-itape-review`;
    navigator.clipboard.writeText(fakeUrl).then(() => {
      showToast(`Link de avaliação copiado para: ${name}!`);
    }).catch(() => {
      showToast(`Review de ${name} compartilhada!`);
    });
  };

  // Submit modern review form
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const colors = ["bg-red-500", "bg-blue-500", "bg-emerald-500", "bg-purple-500", "bg-pink-500", "bg-indigo-500"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const createdReview: GoogleReview = {
      id: `custom-${Date.now()}`,
      name: newName,
      subtitle: "Aluno Coliseum",
      stars: newStars,
      time: "Agora mesmo",
      text: newComment,
      tags: newSelectedTags,
      likes: 0,
      likedByUser: false,
      avatarColor: randomColor,
    };

    setReviews(prev => [createdReview, ...prev]);
    setIsModalOpen(false);
    
    // reset form fields
    setNewName("");
    setNewStars(5);
    setNewComment("");
    setNewSelectedTags([]);
    
    showToast("Muito obrigado! Sua avaliação foi cadastrada com sucesso.");
  };

  const toggleFormTag = (tag: string) => {
    setNewSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Filter reviews
  const filteredReviews = reviews.filter(rev => {
    if (selectedTag === "Tudo") return true;
    return rev.tags.includes(selectedTag);
  });

  // Sort reviews
  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === "relevant") {
      return b.likes - a.likes;
    }
    if (sortBy === "newest") {
      // Custom reviews always on top first, then index
      const aIsCustom = a.id.startsWith("custom-");
      const bIsCustom = b.id.startsWith("custom-");
      if (aIsCustom && !bIsCustom) return -1;
      if (!aIsCustom && bIsCustom) return 1;
      return b.id.localeCompare(a.id);
    }
    if (sortBy === "oldest") {
      return a.id.localeCompare(b.id);
    }
    return 0;
  });

  const getInitials = (name: string) => {
    return name.split(" ").slice(0, 2).map(part => part[0]).join("").toUpperCase();
  };

  return (
    <section id="depoimentos" className="relative py-20 sm:py-28 bg-zinc-950 overflow-hidden">
      {/* Glow lights backdrop */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-zinc-900/40 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-zinc-900 border border-zinc-800 px-3.5 py-1.5 rounded-full">
            AVALIAÇÕES NO GOOGLE MAPS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase mt-4 mb-4">
            Resumo de Avaliações
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Veja a opinião real de nossos alunos e membros da comunidade local de Itapetininga
          </p>
        </div>

        {/* Floating Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-zinc-900 border border-amber-500/40 text-white px-5 py-3.5 rounded-xl shadow-2xl shadow-black/80 max-w-sm"
              id="google-toast"
            >
              <div className="bg-amber-400 text-black p-1 rounded-full flex-shrink-0">
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Master Bento Container grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Google rating summary dashboard */}
          <div className="lg:col-span-4 bg-zinc-900/30 border border-zinc-900 p-6 sm:p-8 rounded-3xl sticky top-24">
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider border-b border-zinc-900 pb-3 font-display">
              Classificação geral
            </h3>
            
            {/* 4.7 summary block */}
            <div className="flex items-center gap-6 mb-8 justify-between">
              <div>
                <div className="text-6xl font-black font-display text-white tracking-tight">4,7</div>
                <div className="flex gap-1 my-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400 select-none animate-pulse" />
                  ))}
                </div>
                <div className="text-zinc-400 text-sm font-semibold select-none">
                  215 avaliações
                </div>
              </div>

              {/* Verified badge styling */}
              <div className="text-right flex flex-col items-end">
                <div className="bg-amber-400/5 border border-amber-400/20 text-amber-400 text-[10px] font-mono uppercase tracking-widest py-1 px-3.5 rounded-full select-none">
                  100% Verificado
                </div>
                <span className="text-[10px] text-zinc-500 mt-2 block">Academia Coliseum Itape</span>
              </div>
            </div>

            {/* Progress distribution list */}
            <div className="space-y-2.5 mb-8" id="rating-distribution-graph">
              {distributionData.map((row) => (
                <div key={row.star} className="flex items-center gap-3 text-xs">
                  <span className="w-3 text-zinc-400 font-bold font-mono text-right">{row.star}</span>
                  <div className="flex-1 h-2 bg-zinc-950 rounded-full overflow-hidden border border-zinc-900/30">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-amber-400 rounded-full"
                    />
                  </div>
                  <span className="w-8 text-zinc-500 font-mono text-left">{row.percent}%</span>
                </div>
              ))}
            </div>

            {/* Evaluate click-to-trigger block */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm tracking-uppercase uppercase tracking-wider shadow-lg shadow-amber-400/10 cursor-pointer transition-all duration-300 font-mono active:scale-98"
              id="btn-trigger-review"
            >
              <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
              Avaliar no Google
            </button>
            
            <p className="text-center text-[10px] text-zinc-500 mt-3">
              Mostrando as avaliações recomendadas enviadas por alunos
            </p>
          </div>

          {/* Right Column: Google Reviews feeds & interactive category tabs */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Filter and sorting control block */}
            <div className="bg-zinc-900/25 border border-zinc-900/60 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              
              {/* Category pills container */}
              <div className="flex flex-wrap items-center gap-2" id="reviews-filters">
                {tagsList.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => setSelectedTag(tag.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      selectedTag === tag.id
                        ? "bg-amber-400 text-black font-bold shadow-md shadow-amber-400/5"
                        : "bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-800"
                    }`}
                  >
                    <span>{tag.label}</span>
                    {tag.count !== null && (
                      <span className={`ml-1.5 px-1.5 py-0.2 rounded text-[10px] ${
                        selectedTag === tag.id ? "bg-black/10 text-black" : "bg-zinc-800 text-zinc-500"
                      }`}>
                        {tag.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Sorting triggers dropdown */}
              <div className="flex items-center gap-2 text-xs text-zinc-400 self-end sm:self-auto">
                <ArrowUpDown className="h-3.5 w-3.5 text-zinc-500" />
                <span className="font-semibold select-none">Ordenar:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg py-1 px-2.5 text-xs text-white focus:outline-none focus:border-amber-400 cursor-pointer"
                  style={{ colorScheme: "dark" }}
                >
                  <option value="relevant">Mais Relevantes</option>
                  <option value="newest">Mais Recentes</option>
                  <option value="oldest">Mais Antigas</option>
                </select>
              </div>

            </div>

            {/* List feed container */}
            <div className="space-y-4" id="google-reviews-feed-container">
              <AnimatePresence mode="popLayout">
                {sortedReviews.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 bg-zinc-900/20 border border-dashed border-zinc-900 rounded-2xl"
                  >
                    <MessageSquare className="h-10 w-10 text-zinc-600 mx-auto mb-3" />
                    <p className="text-zinc-400 text-sm font-semibold">Nenhuma avaliação encontrada nessa categoria.</p>
                    <button
                      onClick={() => setSelectedTag("Tudo")}
                      className="mt-3 text-xs text-amber-400 hover:underline cursor-pointer"
                    >
                      Mostrar todas as avaliações
                    </button>
                  </motion.div>
                ) : (
                  sortedReviews.map((rev) => (
                    <motion.div
                      layout
                      key={rev.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.25 }}
                      className="bg-zinc-900/40 hover:bg-zinc-900/60 border border-zinc-900/80 p-5 sm:p-6 rounded-2xl transition-all duration-200 text-left hover:border-zinc-800/80"
                    >
                      {/* Sub-header info row */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3.5">
                          {/* Colored initials avatar */}
                          <div className={`w-11 h-11 rounded-full ${rev.avatarColor} text-white flex items-center justify-center font-bold text-sm tracking-wider shadow-lg`}>
                            {getInitials(rev.name)}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h4 className="text-white text-sm sm:text-base font-bold leading-tight">{rev.name}</h4>
                            </div>
                            
                            {/* Stats sub */}
                            <div className="flex items-center gap-2 mt-0.5 text-zinc-500 text-[10px] sm:text-xs font-medium">
                              <span className="text-amber-400 font-semibold">{rev.subtitle}</span>
                              {rev.reviewsCount && (
                                <>
                                  <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                  <span>{rev.reviewsCount} avaliações</span>
                                </>
                              )}
                              {rev.photosCount && (
                                <>
                                  <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                  <span>{rev.photosCount} fotos</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Stars output */}
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, index) => (
                              <Star
                                key={index}
                                className={`h-3.5 w-3.5 ${
                                  index < rev.stars ? "fill-amber-400 text-amber-400" : "text-zinc-700"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-zinc-500 font-mono">{rev.time}</span>
                        </div>
                      </div>

                      {/* Comment text body */}
                      <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed mb-4 whitespace-pre-wrap">
                        {rev.text}
                      </p>

                      {/* Display matched tag labels inside card */}
                      {rev.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {rev.tags.map((tg) => (
                            <span 
                              key={tg} 
                              onClick={() => setSelectedTag(tg)}
                              className="text-[9px] font-mono uppercase bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded cursor-pointer hover:border-amber-400/30 hover:text-white transition-all"
                            >
                              #{tg}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Interactive meta triggers */}
                      <div className="flex items-center gap-4 pt-3 border-t border-zinc-900/60 text-xs text-zinc-500">
                        <button
                          onClick={() => handleLike(rev.id)}
                          className={`flex items-center gap-1.5 cursor-pointer transition-all ${
                            rev.likedByUser ? "text-amber-400 font-bold" : "hover:text-zinc-300"
                          }`}
                        >
                          <ThumbsUp className={`h-3.5 w-3.5 ${rev.likedByUser ? "fill-amber-400/10" : ""}`} />
                          <span>Gostei {rev.likes > 0 && `(${rev.likes})`}</span>
                        </button>
                        
                        <button
                          onClick={() => handleShare(rev.name)}
                          className="flex items-center gap-1.5 hover:text-zinc-350 transition-colors cursor-pointer"
                        >
                          <Share2 className="h-3.5 w-3.5" />
                          <span>Compartilhar</span>
                        </button>
                      </div>

                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>

      {/* Evaluate Write-a-Review Dialog Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop cover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />

            {/* Content card body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -30 }}
              className="relative bg-zinc-950 border border-zinc-850 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 select-none z-10 text-left gold-glow"
              id="google-review-modal"
            >
              
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-900 mb-6">
                <div>
                  <h3 className="text-xl font-bold font-display text-white uppercase tracking-tight">
                    Avaliar Coliseum Itape
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Sua opinião ajuda nossa equipe a evoluir!</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-all cursor-pointer"
                  aria-label="Fecar modal"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Form body */}
              <form onSubmit={handleSubmitReview} className="space-y-5">
                
                {/* Score Stars clicker */}
                <div>
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2.5 block">
                    Sua classificação:
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setNewStars(level)}
                        className="p-1 hover:scale-115 transition-all text-zinc-300 cursor-pointer"
                        title={`${level} estrelas`}
                      >
                        <Star
                          className={`h-8 w-8 transition-transform duration-100 ${
                            level <= newStars ? "fill-amber-400 text-amber-500 stroke-[1.5]" : "text-zinc-800"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2 block">
                    Seu nome completo:
                  </label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ex: João da Silva"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                {/* Tags multi-select selection list */}
                <div>
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2 block">
                    Marque os assuntos da sua avaliação:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["jiu jitsu", "custo", "familiar", "aulas", "preço"].map((tag) => {
                      const isSelected = newSelectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleFormTag(tag)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-150 border cursor-pointer ${
                            isSelected
                              ? "bg-amber-400 text-black border-amber-400 font-bold"
                              : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-800 hover:text-zinc-100"
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Text comment review text area */}
                <div>
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2 block">
                    Escreva sua avaliação de forma detalhada:
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="O que você mais gosta na Coliseum? Atendimento, treinos, instalações..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400 transition-colors resize-none placeholder-zinc-650"
                  />
                </div>

                {/* Submit action button */}
                <div className="pt-4 border-t border-zinc-900 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-3 rounded-xl hover:bg-zinc-900 text-zinc-400 hover:text-white transition-all text-xs uppercase tracking-wider font-semibold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-98 cursor-pointer"
                  >
                    Publicar agora
                  </button>
                </div>

              </form>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
