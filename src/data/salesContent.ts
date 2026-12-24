export const HERO_BUNDLE_IMAGE = '/assets/hero_pascoa_cutout.png';
export const POPUP_CHECKOUT_URL = 'https://app.zuptos.com.br/checkout/437a1e7084e58d39';

export interface BonusItem {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  referencePrice: number;
  imageSrc: string;
  icon: 'calculator' | 'catalog' | 'gift' | 'megaphone';
}

export const BONUS_ITEMS: BonusItem[] = [
  {
    id: 'precificacao',
    number: '01',
    label: 'BÔNUS 01',
    title: 'Guia de Precificação e Lucro',
    description:
      'Aprenda a calcular custos, definir preços de venda e entender suas margens de lucro.',
    referencePrice: 19.9,
    imageSrc: '/assets/aistudio/image_75ba2cab.png',
    icon: 'calculator',
  },
  {
    id: 'catalogo',
    number: '02',
    label: 'BÔNUS 02',
    title: 'Catálogo de Vendas para Páscoa',
    description:
      'Apresente seus produtos de maneira organizada e atrativa, facilitando a divulgação da sua produção.',
    referencePrice: 17.9,
    imageSrc: '/assets/aistudio/image_384b2ca0.png',
    icon: 'catalog',
  },
  {
    id: 'embalagens',
    number: '03',
    label: 'BÔNUS 03',
    title: 'Guia de Embalagens e Apresentação',
    description:
      'Descubra ideias de embalagens para valorizar seus ovos de Páscoa e encantar na hora de presentear.',
    referencePrice: 19.9,
    imageSrc: '/assets/aistudio/image_cedda3fa.png',
    icon: 'gift',
  },
  {
    id: 'divulgacao',
    number: '04',
    label: 'BÔNUS 04',
    title: 'Kit de Divulgação para Vender Mais',
    description:
      'Tenha materiais de apoio para divulgar seus produtos nas redes sociais e no WhatsApp.',
    referencePrice: 21.9,
    imageSrc: '/assets/aistudio/image_4c19a6b8.png',
    icon: 'megaphone',
  },
];

export interface SummaryRow {
  label: string;
  value: string;
}

export const PURCHASE_SUMMARY: SummaryRow[] = [
  { label: 'Material principal', value: '150 receitas' },
  { label: 'Formato', value: 'Digital' },
  { label: 'Bônus no completo', value: '4 materiais' },
  { label: 'Garantia', value: '7 dias' },
];

export interface PlanItem {
  id: string;
  title: string;
  description: string;
  price: number;
  summary: string;
  features: string[];
  excludedFeatures?: string[];
  ctaLabel: string;
  checkoutUrl: string;
  featured: boolean;
  topBadge?: string;
  imageSrc?: string;
}

export const PLANS: PlanItem[] = [
  {
    id: 'completo',
    title: 'Plano Completo',
    description: 'Receitas e apoio para sua próxima oportunidade.',
    price: 29.9,
    summary: '150 receitas + 4 bônus exclusivos',
    features: [
      '150 Receitas de Ovos de Páscoa',
      'Guia de Precificação e Lucro',
      'Catálogo de Vendas para Páscoa',
      'Guia de Embalagens e Apresentação',
      'Kit de Divulgação para Vender Mais',
      'Receitas organizadas por categorias',
      'Receitas pensadas para a prática na cozinha',
      'Acesso digital imediato após confirmação',
      'Acesso vitalício ao material',
      'Suporte prioritário',
      'Garantia de 7 dias',
    ],
    ctaLabel: 'Quero o plano completo',
    checkoutUrl: 'https://app.zuptos.com.br/checkout/dcf495d0a6da1fbd',
    featured: true,
    topBadge: 'PLANO MAIS COMPRADO!',
    imageSrc: HERO_BUNDLE_IMAGE,
  },
  {
    id: 'basico',
    title: 'Plano Básico',
    description: 'O essencial para colocar a mão no chocolate.',
    price: 10,
    summary: '150 receitas em material digital',
    features: [
      '150 Receitas de Ovos de Páscoa',
      'Acesso digital imediato',
      'Garantia de 7 dias',
    ],
    excludedFeatures: ['Sem bônus incluídos', 'Sem suporte prioritário'],
    ctaLabel: 'Quero o plano básico',
    checkoutUrl: 'https://app.zuptos.com.br/checkout/b4537b414516c688',
    featured: false,
  },
];

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'recebimento',
    question: 'Como vou receber o material?',
    answer:
      'O material é 100% digital. Assim que a compra for confirmada, você recebe tudo diretamente no seu WhatsApp e no seu e-mail.',
  },
  {
    id: 'acesso',
    question: 'O acesso é imediato?',
    answer:
      'Sim, o acesso é imediato! Você recebe o material na hora no seu WhatsApp e no seu e-mail.',
  },
  {
    id: 'experiencia',
    question: 'Preciso ter experiência com confeitaria?',
    answer:
      'O material é voltado a quem deseja aprender a produzir ovos de Páscoa. Experiência prévia pode ajudar, mas não é uma exigência para começar a aprender.',
  },
  {
    id: 'vendas',
    question: 'Posso utilizar as receitas para produzir e vender?',
    answer:
      'Sim, a proposta do material é ajudar você a produzir para consumo ou venda. Os resultados dependem da sua prática, dos custos e do seu mercado.',
  },
  {
    id: 'digital',
    question: 'O material é digital?',
    answer:
      'Sim. Você está adquirindo um material digital, não um livro físico nem ovos de chocolate.',
  },
  {
    id: 'garantia',
    question: 'Como funciona a garantia?',
    answer:
      'Você tem 7 dias para solicitar o reembolso. O canal e as orientações para a solicitação serão informados na compra.',
  },
  {
    id: 'diferenca',
    question: 'Qual a diferença entre o plano básico e o completo?',
    answer:
      'O básico inclui as 150 receitas. O completo inclui as mesmas 150 receitas e os quatro bônus de precificação, catálogo, embalagens e divulgação.',
  },
];
