export interface Recipe {
  id: string;
  title: string;
  description: string;
  instructions: string[];
  ingredients: string[];
  category: 'breakfast' | 'lunch' | 'dinner';
  macros: { carbs: string; protein: string; fat: string };
}

export const RECIPES: Recipe[] = [
  // CAFÉ DA MANHÃ (30)
  ...Array.from({ length: 30 }).map((_, i) => ({
    id: `b-${i}`,
    category: 'breakfast' as const,
    title: [
      "Ovos Mexidos com Bacon e Abacate", "Panqueca de Farinha de Amêndoas", "Omelete de Espinafre e Queijo", 
      "Muffins de Ovo e Legumes", "Smoothie de Coco e Morango", "Pão de Queijo Keto", 
      "Waffles de Abobrinha", "Iogurte de Coco com Nozes", "Café à Prova de Balas (Bulletproof)", 
      "Ovos Benedict na Base de Cogumelo", "Mingau de Linhaça e Chia", "Crepioca de Couve-Flor",
      "Bacon Enrolado em Aspargos", "Frittata de Salmão Defumado", "Pudim de Chia com Leite de Amêndoas",
      "Ovos Cozidos com Maionese Caseira", "Tostada de Pão Keto com Ovo", "Shakshuka Cetogênica",
      "Presunto Recheado com Cream Cheese", "Bowl de Frutas Vermelhas e Creme", "Salsicha Artesanal com Ovos",
      "Panqueca de Coco", "Omelete de Cogumelos", "Wrap de Alface com Ovos", "Mousse de Abacate Salgada",
      "Pão de Nuvem (Cloud Bread)", "Quiche Sem Massa de Espinafre", "Smoothie Verde Keto",
      "Ovos com Chouriço", "Bolo de Caneca Keto de Canela"
    ][i] || `Café da Manhã Keto ${i+1}`,
    description: "Uma opção deliciosa e nutritiva para começar o dia com energia e em cetose.",
    ingredients: ["3 ovos", "2 fatias de bacon", "1/2 abacate", "Sal e pimenta a gosto"],
    instructions: [
      "Aqueça a frigideira e frite o bacon até ficar crocante.",
      "Bata os ovos e despeje na mesma frigideira.",
      "Mexa suavemente até atingir a consistência desejada.",
      "Sirva com fatias de abacate fresco."
    ],
    macros: { carbs: "4g", protein: "18g", fat: "32g" }
  })),

  // ALMOÇO (30)
  ...Array.from({ length: 30 }).map((_, i) => ({
    id: `l-${i}`,
    category: 'lunch' as const,
    title: [
      "Picanha na Manteiga com Brócolis", "Frango com Quiabo Keto", "Salmão Grelhado com Aspargos",
      "Espaguete de Abobrinha à Bolonhesa", "Salada Caesar com Frango (sem croutons)", "Strogonoff de Carne com Creme de Leite",
      "Peixe Assado com Crosta de Ervas", "Hambúrguer no Prato com Queijo e Bacon", "Couve-Flor Gratinada com Bacon",
      "Sobrecoxa de Frango Assada com Pele", "Salada de Atum com Maionese e Aipo", "Carne de Panela com Legumes de Baixo Amido",
      "Lasanha de Berinjela", "Frango Xadrez Keto", "Moqueca de Peixe com Leite de Coco",
      "Costelinha de Porco com Couve Refogada", "Salpicão de Frango Keto", "Nhoque de Ricota e Espinafre",
      "Almôndegas Recheadas com Queijo", "Peito de Frango Recheado com Espinafre", "Salada de Camarão e Abacate",
      "Arroz de Couve-Flor com Carne Seca", "Escondidinho de Abóbora com Frango", "Bife Acebolado com Salada Verde",
      "Frango ao Curry com Leite de Coco", "Torta de Atum Sem Massa", "Lombo de Porco com Alecrim",
      "Salada de Polvo", "Omelete de Forno com Legumes", "Bowl de Carne Moída e Guacamole"
    ][i] || `Almoço Keto ${i+1}`,
    description: "Refeição completa rica em gorduras boas e proteínas para manter a saciedade.",
    ingredients: ["200g de proteína", "1 xícara de vegetais verdes", "2 colheres de gordura (azeite/manteiga)"],
    instructions: [
      "Prepare a proteína temperando com sal e ervas.",
      "Grelhe ou asse até o ponto desejado.",
      "Refogue os vegetais na manteiga ou azeite.",
      "Monte o prato e finalize com um fio de azeite."
    ],
    macros: { carbs: "6g", protein: "28g", fat: "35g" }
  })),

  // JANTA (30)
  ...Array.from({ length: 30 }).map((_, i) => ({
    id: `d-${i}`,
    category: 'dinner' as const,
    title: [
      "Sopa de Legumes com Carne", "Omelete de Queijo e Presunto", "Frango Grelhado com Salada de Folhas",
      "Peixe Cozido com Legumes", "Caldo de Abóbora com Gengibre", "Salada de Ovos com Bacon",
      "Espetinho de Carne e Vegetais", "Abobrinha Recheada com Carne Moída", "Pizza Keto com Massa de Couve-Flor",
      "Tacos de Alface com Carne e Sour Cream", "Sopa de Tomate com Manjericão", "Frango com Brócolis ao Molho Branco",
      "Salmão com Molho de Maracujá (sem açúcar)", "Carne Moída com Quiabo", "Berinjela à Parmegiana Keto",
      "Salada de Frango com Nozes", "Sopa de Cebola Keto", "Peixe Empanado na Farinha de Amêndoas",
      "Quiche de Alho Poró Sem Massa", "Frango com Creme de Milho (Keto adaptado)", "Salada de Verão com Queijo Feta",
      "Creme de Espinafre com Frango", "Espetinho de Frango com Bacon", "Hambúrguer de Atum",
      "Salada de Carne com Molho de Ervas", "Sopa de Couve-Flor com Queijo", "Frango Assado com Ervas",
      "Salada de Pepino e Iogurte", "Ovos Cozidos com Salada de Tomate", "Wrap de Couve com Recheio de Carne"
    ][i] || `Janta Keto ${i+1}`,
    description: "Uma janta leve e nutritiva para uma noite de sono tranquila e reparadora.",
    ingredients: ["150g de proteína leve", "Vegetais de baixo amido", "Azeite de oliva"],
    instructions: [
      "Cozinhe a proteína de forma leve (grelhada ou cozida).",
      "Prepare uma salada fresca ou vegetais no vapor.",
      "Tempere com limão e azeite.",
      "Sirva porções moderadas."
    ],
    macros: { carbs: "5g", protein: "22g", fat: "25g" }
  }))
];

export const COMMON_INGREDIENTS = [
  "Ovos", "Bacon", "Abacate", "Azeite de Oliva", "Manteiga", "Frango", "Carne Moída", "Peixe",
  "Brócolis", "Couve-Flor", "Espinafre", "Abobrinha", "Queijo Mussarela", "Queijo Prato",
  "Creme de Leite", "Castanhas", "Nozes", "Amêndoas", "Coco Ralado", "Leite de Coco",
  "Alface", "Tomate", "Pepino", "Berinjela", "Pimentão", "Alho", "Cebola",
  "Salmão", "Atum", "Camarão", "Carne Seca", "Lombo de Porco", "Salsicha", "Presunto"
];
