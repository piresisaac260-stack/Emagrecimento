/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  Upload, 
  CheckCircle2, 
  Flame, 
  Utensils, 
  Info, 
  ChevronRight, 
  RefreshCcw,
  ChefHat,
  Zap,
  ArrowRight,
  Search,
  BookOpen,
  Wand2,
  Home,
  Plus,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RECIPES, COMMON_INGREDIENTS, Recipe } from './data/recipes';

// --- Types ---
interface KetoResult {
  title: string;
  description: string;
  macros: {
    carbs: string;
    protein: string;
    fat: string;
  };
  tips: string[];
  variationName: string;
}

// --- Mock Data for Analysis ---
const MOCK_ANALYSIS_RESULTS: Record<string, KetoResult[]> = {
  "default": [
    {
      variationName: "Versão Clássica",
      title: "Otimização de Almoço Brasileiro",
      description: "Transformamos seu prato típico em uma potência cetogênica mantendo o sabor.",
      macros: { carbs: "5g", protein: "25g", fat: "35g" },
      tips: [
        "Substitua o arroz por couve-flor picada refogada no alho.",
        "Troque o feijão por brócolis ou aspargos grelhados.",
        "Adicione meio abacate para atingir sua meta de gorduras boas."
      ]
    },
    {
      variationName: "Versão Prática",
      title: "Bowl Keto Express",
      description: "Para quem tem pressa mas não quer sair da cetose.",
      macros: { carbs: "3g", protein: "20g", fat: "40g" },
      tips: [
        "Use mix de folhas verdes escuras como base.",
        "Adicione ovos cozidos e bacon crocante.",
        "Regue generosamente com azeite de oliva extra virgem."
      ]
    },
    {
      variationName: "Versão Gourmet",
      title: "Salmão com Crosta de Castanhas",
      description: "Uma opção sofisticada e extremamente nutritiva.",
      macros: { carbs: "4g", protein: "28g", fat: "38g" },
      tips: [
        "Use farinha de amêndoas para a crosta do peixe.",
        "Acompanhe com purê de abóbora cabotiá (em moderação).",
        "Finalize com raspas de limão siciliano."
      ]
    }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'recipes' | 'chef'>('home');
  const [step, setStep] = useState<'input' | 'processing' | 'results'>('input');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [recipeCategory, setRecipeCategory] = useState<'breakfast' | 'lunch' | 'dinner'>('breakfast');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  
  // Chef IA State
  const [myIngredients, setMyIngredients] = useState<string[]>([]);
  const [customIngredient, setCustomIngredient] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        startProcessing();
      };
      reader.readAsDataURL(file);
    }
  };

  const startProcessing = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('results');
    }, 3000);
  };

  const resetAnalysis = () => {
    setStep('input');
    setSelectedImage(null);
  };

  const toggleIngredient = (ing: string) => {
    setMyIngredients(prev => 
      prev.includes(ing) ? prev.filter(i => i !== ing) : [...prev, ing]
    );
  };

  const addCustomIngredient = () => {
    if (customIngredient.trim()) {
      setMyIngredients(prev => [...prev, customIngredient.trim()]);
      setCustomIngredient('');
    }
  };

  const generateRecipe = () => {
    if (myIngredients.length === 0) return;
    setIsGenerating(true);
    setTimeout(() => {
      const mockGenerated: Recipe = {
        id: 'gen-1',
        title: `Mix Keto de ${myIngredients[0]} e ${myIngredients[1] || 'Especiarias'}`,
        description: "Uma criação exclusiva baseada nos ingredientes que você tem em casa.",
        category: 'lunch',
        ingredients: myIngredients,
        instructions: [
          "Aqueça uma frigideira com uma fonte de gordura (azeite ou manteiga).",
          `Refogue o ${myIngredients[0]} até dourar levemente.`,
          `Adicione os demais ingredientes (${myIngredients.slice(1).join(', ')}) e misture bem.`,
          "Tempere com sal, pimenta e ervas a gosto.",
          "Cozinhe em fogo baixo por 5-10 minutos e sirva quente."
        ],
        macros: { carbs: "5g", protein: "24g", fat: "30g" }
      };
      setGeneratedRecipe(mockGenerated);
      setIsGenerating(false);
    }, 3000);
  };

  const filteredRecipes = RECIPES.filter(r => 
    r.category === recipeCategory && 
    r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 min-h-screen flex flex-col pb-24">
      {/* Header */}
      <header className="text-center mb-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4"
        >
          <Flame className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium tracking-wide uppercase">KetoFlow Brasil</span>
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
          Keto<span className="gradient-text">Flow</span>
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {/* HOME / ANALYSIS TAB */}
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col items-center"
            >
              {step === 'input' && (
                <div className="w-full max-w-2xl">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="glass rounded-3xl p-12 border-2 border-dashed border-white/10 hover:border-emerald-500/50 transition-all cursor-pointer group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Camera className="w-10 h-10 text-emerald-400" />
                      </div>
                      <h2 className="text-2xl font-semibold mb-2">Analisar Refeição</h2>
                      <p className="text-slate-400 mb-8">Envie uma foto para verificar se é cetogênica</p>
                      <button className="px-6 py-3 rounded-xl bg-white text-slate-950 font-semibold flex items-center gap-2 hover:bg-slate-200 transition-colors">
                        <Upload className="w-4 h-4" />
                        Escolher Foto
                      </button>
                    </div>
                    <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                    {[
                      { icon: Utensils, title: "Análise Real", desc: "Identificamos macros por imagem." },
                      { icon: Info, title: "Dicas de Troca", desc: "Sugestões para reduzir carbs." },
                      { icon: ChefHat, title: "Chef IA", desc: "Crie receitas com o que tem." }
                    ].map((item, i) => (
                      <div key={i} className="glass p-6 rounded-2xl">
                        <item.icon className="w-6 h-6 text-emerald-400 mb-3" />
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-xs text-slate-400">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step === 'processing' && (
                <div className="flex flex-col items-center text-center py-20">
                  <div className="relative w-32 h-32 mb-8">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-4 border-emerald-500/20 rounded-full" />
                    <motion.div animate={{ rotate: -360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="absolute inset-2 border-4 border-t-emerald-400 rounded-full" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Zap className="w-8 h-8 text-emerald-400 animate-pulse" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Analisando...</h2>
                  <p className="text-slate-400 italic">"Calculando macros e buscando alternativas..."</p>
                </div>
              )}

              {step === 'results' && (
                <div className="w-full">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold">Análise de Imagem</h2>
                    <button onClick={resetAnalysis} className="flex items-center gap-2 text-emerald-400 font-medium"><RefreshCcw className="w-4 h-4" /> Nova Foto</button>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {MOCK_ANALYSIS_RESULTS.default.map((result, idx) => (
                      <div key={idx} className="glass rounded-3xl p-6 flex flex-col">
                        <div className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full inline-block mb-4 w-fit">{result.variationName}</div>
                        <h3 className="text-xl font-bold mb-3">{result.title}</h3>
                        <p className="text-slate-400 text-sm mb-6">{result.description}</p>
                        <div className="grid grid-cols-3 gap-2 mb-6">
                          {Object.entries(result.macros).map(([key, val]) => (
                            <div key={key} className="bg-white/5 rounded-xl p-2 text-center">
                              <span className="block text-[10px] uppercase text-slate-500 font-bold">{key}</span>
                              <span className="text-sm font-bold text-emerald-400">{val}</span>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-3">
                          {result.tips.map((tip, i) => (
                            <div key={i} className="flex gap-3 text-sm">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span className="text-slate-300">{tip}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* RECIPES EXPLORER TAB */}
          {activeTab === 'recipes' && (
            <motion.div 
              key="recipes"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex gap-2 p-1 glass rounded-2xl w-fit">
                  {[
                    { id: 'breakfast', label: 'Café da Manhã' },
                    { id: 'lunch', label: 'Almoço' },
                    { id: 'dinner', label: 'Jantar' }
                  ].map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setRecipeCategory(cat.id as any)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${recipeCategory === cat.id ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Buscar receita..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="glass pl-12 pr-6 py-3 rounded-2xl w-full md:w-64 focus:outline-none focus:ring-2 ring-emerald-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRecipes.map((recipe) => (
                  <motion.div 
                    layoutId={recipe.id}
                    key={recipe.id}
                    onClick={() => setSelectedRecipe(recipe)}
                    className="glass rounded-3xl p-6 cursor-pointer hover:border-emerald-500/30 transition-all group"
                  >
                    <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{recipe.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{recipe.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-3 text-[10px] font-bold text-slate-500">
                        <span>{recipe.macros.carbs} CARBS</span>
                        <span>{recipe.macros.protein} PROT</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-emerald-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* AI CHEF TAB */}
          {activeTab === 'chef' && (
            <motion.div 
              key="chef"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-4xl mx-auto"
            >
              <div className="text-center mb-12">
                <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4">
                  <Wand2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Chef IA Keto</h2>
                <p className="text-slate-400">Marque o que você tem e eu crio uma receita exclusiva.</p>
              </div>

              {!generatedRecipe && !isGenerating ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="glass rounded-3xl p-8">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      Ingredientes Comuns
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {COMMON_INGREDIENTS.map(ing => (
                        <button 
                          key={ing}
                          onClick={() => toggleIngredient(ing)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${myIngredients.includes(ing) ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-white/10 text-slate-400 hover:border-white/30'}`}
                        >
                          {ing}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="glass rounded-3xl p-8">
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Plus className="w-5 h-5 text-emerald-400" />
                        Outros Ingredientes
                      </h3>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Ex: Pimenta do reino..." 
                          value={customIngredient}
                          onChange={(e) => setCustomIngredient(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && addCustomIngredient()}
                          className="flex-grow glass px-4 py-3 rounded-xl focus:outline-none"
                        />
                        <button onClick={addCustomIngredient} className="p-3 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all">
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {myIngredients.filter(i => !COMMON_INGREDIENTS.includes(i)).map(ing => (
                          <span key={ing} className="px-3 py-1 rounded-lg bg-white/5 text-xs flex items-center gap-2">
                            {ing}
                            <X className="w-3 h-3 cursor-pointer hover:text-red-400" onClick={() => toggleIngredient(ing)} />
                          </span>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={generateRecipe}
                      disabled={myIngredients.length === 0}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold text-lg shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100"
                    >
                      Gerar Receita Mágica
                    </button>
                  </div>
                </div>
              ) : isGenerating ? (
                <div className="flex flex-col items-center text-center py-20">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-20 h-20 rounded-3xl gradient-bg flex items-center justify-center mb-8"
                  >
                    <Wand2 className="w-10 h-10 text-emerald-400" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-2">Criando sua Receita...</h2>
                  <p className="text-slate-400 italic">"Combinando sabores e otimizando macros..."</p>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-3xl p-8 max-w-2xl mx-auto"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-3xl font-bold mb-2">{generatedRecipe?.title}</h3>
                      <p className="text-slate-400">{generatedRecipe?.description}</p>
                    </div>
                    <button onClick={() => setGeneratedRecipe(null)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                      <RefreshCcw className="w-5 h-5 text-emerald-400" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {Object.entries(generatedRecipe?.macros || {}).map(([key, val]) => (
                      <div key={key} className="bg-white/5 rounded-2xl p-4 text-center">
                        <span className="block text-xs uppercase text-slate-500 font-bold mb-1">{key}</span>
                        <span className="text-lg font-bold text-emerald-400">{val}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase text-slate-500 tracking-wider mb-3">Ingredientes Utilizados:</h4>
                      <div className="flex flex-wrap gap-2">
                        {generatedRecipe?.ingredients.map(ing => (
                          <span key={ing} className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-medium">{ing}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase text-slate-500 tracking-wider mb-3">Modo de Preparo:</h4>
                      <div className="space-y-4">
                        {generatedRecipe?.instructions.map((step, i) => (
                          <div key={i} className="flex gap-4">
                            <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-emerald-400 shrink-0">{i + 1}</span>
                            <p className="text-slate-300 text-sm leading-relaxed">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Recipe Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div 
              layoutId={selectedRecipe.id}
              className="relative glass w-full max-w-2xl rounded-3xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-8 overflow-y-auto">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold">{selectedRecipe.title}</h3>
                  <button onClick={() => setSelectedRecipe(null)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <p className="text-slate-400 mb-8">{selectedRecipe.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {Object.entries(selectedRecipe.macros).map(([key, val]) => (
                    <div key={key} className="bg-white/5 rounded-2xl p-4 text-center">
                      <span className="block text-xs uppercase text-slate-500 font-bold mb-1">{key}</span>
                      <span className="text-lg font-bold text-emerald-400">{val}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-bold uppercase text-slate-500 tracking-wider mb-4">Ingredientes:</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedRecipe.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold uppercase text-slate-500 tracking-wider mb-4">Modo de Preparo:</h4>
                    <div className="space-y-4">
                      {selectedRecipe.instructions.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-emerald-400 shrink-0">{i + 1}</span>
                          <p className="text-slate-300 text-sm leading-relaxed">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 glass px-6 py-4 rounded-3xl flex items-center gap-8 z-40 border-emerald-500/20">
        {[
          { id: 'home', icon: Home, label: 'Início' },
          { id: 'recipes', icon: BookOpen, label: 'Receitas' },
          { id: 'chef', icon: Wand2, label: 'Chef IA' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === tab.id ? 'text-emerald-400 scale-110' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <tab.icon className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
