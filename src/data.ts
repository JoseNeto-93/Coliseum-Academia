import { Differential, Testimonial, Plan, GalleryItem, FAQItem } from "./types";
import co1 from "./imagens/co1.png";
import co2 from "./imagens/co2.png";
import co3 from "./imagens/co3.png";
import co4 from "./imagens/co.4png.JPG";
import co5 from "./imagens/co.5png.JPG";
import co6 from "./imagens/co.6png.JPG";

export const DIFFERENTIALS: Differential[] = [
  {
    id: "equipamentos",
    title: "Equipamentos Modernos",
    description: "Aparelhos de última geração com ergonomia projetada para segurança e máxima eficiência muscular.",
    iconName: "Dumbbell",
  },
  {
    id: "personalizado",
    title: "Treinamento Personalizado",
    description: "Profissionais qualificados para elaborar e adaptar planos de treino focados nos seus objetivos.",
    iconName: "UserCheck",
  },
  {
    id: "ambiente",
    title: "Ambiente Motivador",
    description: "Climatização ideal, iluminação dinâmica e som potente para incentivar sua alta performance.",
    iconName: "Flame",
  },
  {
    id: "evolucao",
    title: "Evolução Acompanhada",
    description: "Avaliações físicas detalhadas de bioimpedância periódicas incluídas para medir seu progresso real.",
    iconName: "TrendingUp",
  },
  {
    id: "estendido",
    title: "Horário Estendido",
    description: "Aberto das 06h às 23h de segunda a sexta para você treinar no momento que for melhor para você.",
    iconName: "Clock",
  },
  {
    id: "localizacao",
    title: "Localização Estratégica",
    description: "Fácil acesso na Avenida 5 de Novembro, com estacionamento conveniente e seguro.",
    iconName: "MapPin",
  },
];

export const STATS = [
  { id: "eval", value: 215, suffix: "+", label: "Avaliações Positivas" },
  { id: "students", value: 1000, suffix: "+", label: "Alunos Atendidos" },
  { id: "years", value: 10, suffix: "+", label: "Anos Transformando Vidas" },
  { id: "schedule", prefix: "", value: "De Segunda a Sábado", suffix: "", label: "Atendimento Semanal" },
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Plano Mensal",
    price: "R$ 139,90",
    period: "mês",
    description: "Comece sua jornada com flexibilidade total e sem compromisso de fidelidade.",
    features: [
      "Acesso livre à musculação",
      "Área de cardio de alta intensidade",
      "App de treino com ficha digital",
      "Suporte constante da equipe técnica",
      "Armários rotativos individuais",
    ],
    popular: false,
    tag: "Flexibilidade",
  },
  {
    id: "anual",
    name: "Plano Anual",
    price: "R$ 89,90",
    period: "mês",
    description: "A maior transformação física pelo melhor valor. Economize mais de 35%!",
    features: [
      "Acesso ilimitado de Segunda a Sábado",
      "Área de cardio de alta tecnologia",
      "Treino totalmente personalizado",
      "Isenção total na taxa de adesão",
      "3 Avaliações físicas completas por ano",
      "Acesso prioritário a eventos Coliseum VIP",
      "Trazer 1 convidado ao mês grátis",
    ],
    popular: true,
    savings: "Economia de R$ 600,00 no ano",
    tag: "Melhor Custo-Benefício",
  },
  {
    id: "trimestral",
    name: "Plano Trimestral",
    price: "R$ 119,90",
    period: "mês",
    description: "Equilíbrio perfeito de tempo e consistência para fixar o hábito dos treinos.",
    features: [
      "Acesso livre à musculação",
      "Área de cardio completa",
      "Ficha de treino personalizada",
      "1 Avaliação de bioimpedância de entrada",
      "Descontos exclusivos em parceiros locais",
    ],
    popular: false,
    tag: "Consistência",
  },
];

export const GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    imageUrl: co5,
    category: "Estrutura",
    caption: "",
  },
  {
    id: "gal-2",
    imageUrl: co3,
    category: "Treino",
    caption: "",
  },
  {
    id: "gal-3",
    imageUrl: co4,
    category: "Musculação",
    caption: "",
  },
  {
    id: "gal-4",
    imageUrl: co1,
    category: "Cardio",
    caption: "",
  },
  {
    id: "gal-5",
    imageUrl: co2,
    category: "Funcional",
    caption: "",
  },
  {
    id: "gal-6",
    imageUrl: co6,
    category: "Comunidade",
    caption: "",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Jefferson Oliveira",
    role: "Local Guide",
    isStudentSince: "100 avaliações • 69 fotos",
    comment: "Academia com pegada mais raiz e um estilo mais familiar. Tem bons equipamentos que atendem bem e uma estrutura adequada pra treinar. Clima bom.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "t-2",
    name: "Rafael Danilo",
    role: "Local Guide",
    isStudentSince: "105 avaliações • 134 fotos",
    comment: "Ambiente familiar, acompanhamento dos professores excelente, a melhor academia de itape",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "t-3",
    name: "Mateus Silva",
    role: "Aluno Coliseum",
    isStudentSince: "Avaliação do Google",
    comment: "Muito boa, academia de qualidade, dono gente boa demais",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "t-4",
    name: "Ana Cláudia",
    role: "Aluna Coliseum",
    isStudentSince: "Avaliação do Google",
    comment: "Atendimento fantástico, professores muito legais, equipamentos ótimos.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "t-5",
    name: "Lucas Ribeiro",
    role: "Aluno Coliseum",
    isStudentSince: "Avaliação do Google",
    comment: "Ótimo espaço para exercícios físicos",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150",
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "f-1",
    question: "A Coliseum oferece aula experimental gratuita?",
    answer: "Com certeza! É só clicar no botão de 'Aula Experimental' e agendar sua primeira visita sem compromisso algum para conhecer nossa infraestrutura de ponta.",
  },
  {
    id: "f-2",
    question: "Quais as formas de pagamento aceitas?",
    answer: "Trabalhamos com cartões de crédito (com opção de recorrência para não comprometer o limite total do seu cartão), débito, Pix e dinheiro.",
  },
  {
    id: "f-3",
    question: "Como funciona a definição dos meus treinos?",
    answer: "Assim que você entra para a Coliseum, agendamos uma avaliação física inicial gratuita. Com os dados da avaliação, um de nossos professores prepara seu plano personalizado no nosso aplicativo.",
  },
  {
    id: "f-4",
    question: "Há taxas extras escondidas?",
    answer: "Transparência total é nosso valor. Não cobramos taxas adicionais de manutenção anual ou taxas de matrícula surpresas. Tudo está incluso no valor da mensalidade descrita no seu plano escolhido.",
  },
  {
    id: "f-5",
    question: "Vocês atendem iniciantes que nunca treinaram?",
    answer: "Sim! A maioria de nossos alunos começou do zero. Temos profissionais atenciosos que ensinam cada movimento desde o início, garantindo segurança e uma evolução contínua no seu próprio ritmo.",
  },
];
