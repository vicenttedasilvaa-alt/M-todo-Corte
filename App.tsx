
import React from 'react';
import Hero from './components/Hero';
import { 
  Video, 
  Share2, 
  DollarSign, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Zap, 
  ShieldCheck, 
  ChevronDown,
  Lock,
  MessageSquare,
  Smartphone,
  MousePointer2,
  Gift,
  Search,
  Timer,
  Award,
  ArrowRight
} from 'lucide-react';
import { Module, FAQItem } from './types';

const learningPoints = [
  { title: "Escolha do Nicho", desc: "Como encontrar vídeos que já têm 90% de chance de viralizar." },
  { title: "Mineração de Cortes", desc: "A técnica para identificar os momentos de 'pico' que prendem o olho." },
  { title: "Edição Magnética", desc: "Cortes rápidos, legendas dinâmicas e sound design que hipnotizam." },
  { title: "Postagem Estratégica", desc: "O segredo do SEO para TikTok e Reels entregarem seu vídeo para milhões." },
  { title: "Copyright Blindado", desc: "Como usar conteúdo de terceiros legalmente e sem tomar strikes." },
  { title: "Escala e Renda", desc: "Transforme visualizações em dinheiro através de múltiplas fontes." }
];

const faqs: FAQItem[] = [
  {
    question: "Funciona para iniciantes?",
    answer: "Sim! O Método Corte foi desenhado para quem nunca editou um vídeo na vida. Vamos do básico ao avançado em tempo recorde."
  },
  {
    question: "Preciso aparecer nos vídeos?",
    answer: "De jeito nenhum. O foco aqui são canais 'dark' ou de nicho onde o conteúdo é o protagonista, não você."
  },
  {
    question: "Funciona em 2026?",
    answer: "Com certeza. A demanda por conteúdo rápido e dinâmico só cresce. O método é baseado em princípios psicológicos, não em hacks passageiros."
  },
  {
    question: "Em quanto tempo vejo resultado?",
    answer: "Isso depende da sua aplicação, mas temos alunos que viralizaram e fizeram vendas na primeira semana de execução do método."
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white scroll-smooth overflow-x-hidden">
      
      {/* Navbar — Foco em CTA */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl md:text-2xl font-black italic tracking-tighter flex items-center gap-1">
            MÉTODO <span className="text-red-600">CORTE</span>
            <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
          </div>
          <a href="#preço" className="bg-red-600 hover:bg-red-700 text-white text-[10px] md:text-xs font-black py-3 px-6 rounded-xl transition-all shadow-lg shadow-red-600/20 uppercase tracking-widest active:scale-95">
            GARANTIR MINHA VAGA
          </a>
        </div>
      </nav>

      {/* 1 & 2: Hero Section (Headline & Subheadline incluídas no componente) */}
      <Hero />

      {/* 3: Identificação com a Dor */}
      <section className="py-32 bg-zinc-950 px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-5xl font-black mb-12 uppercase italic tracking-tighter leading-none">
            Cansado de ser apenas um <span className="text-red-600">espectador?</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            {[
              { icon: <DollarSign />, title: "Falta de Renda", desc: "Você vê pessoas postando vídeos simples e ganhando milhares de reais enquanto suas contas só aumentam." },
              { icon: <Search />, title: "Falta de Direção", desc: "Você até tenta editar, mas não sabe o que postar, nem quando postar, nem como atrair público." },
              { icon: <ShieldCheck />, title: "Medo de Copyright", desc: "O medo de ter seu canal excluído ou tomar strikes te trava de começar algo lucrativo." },
              { icon: <Timer />, title: "Sensação de Atraso", desc: "Parece que todo mundo já está ganhando dinheiro no digital, menos você." }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-black/40 rounded-3xl border border-white/5 hover:border-red-600/20 transition-all">
                <div className="text-red-600 mb-4">{item.icon}</div>
                <h4 className="text-xl font-black mb-2 uppercase italic">{item.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5: Oportunidade e Apresentação do Método */}
      <section className="py-32 bg-black px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="flex-1">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none uppercase italic">
              A ERA DO <span className="text-red-600">CORTES</span> CHEGOU.
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              O consumo de vídeos curtos explodiu. TikTok, Reels e Shorts estão sedentos por conteúdo dinâmico. O <b>Método Corte</b> é o sistema replicável que eu criei para que você possa aproveitar essa onda sem precisar ser um cineasta ou expert em tecnologia.
            </p>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
              Diferente de tutoriais soltos que você vê por aí, aqui você recebe o <span className="text-white font-black underline decoration-red-600 underline-offset-8">MAPA COMPLETO</span>. Do primeiro clique à primeira transferência para sua conta.
            </p>
            <div className="flex items-center gap-4 p-6 bg-zinc-900 rounded-3xl border border-red-600/30">
               <Award className="text-red-600" size={40} />
               <div className="text-sm font-bold uppercase tracking-widest text-white">Método testado e validado no campo de batalha digital.</div>
            </div>
          </div>
          <div className="flex-1 relative">
             <div className="absolute -inset-4 bg-red-600/20 blur-3xl rounded-full"></div>
             <img 
               src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200" 
               alt="Dashboard de Resultados" 
               className="relative rounded-3xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
             />
          </div>
        </div>
      </section>

      {/* 6: O que o aluno vai aprender */}
      <section className="py-32 bg-zinc-950 px-6">
        <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black mb-20 uppercase italic tracking-tighter">
                O QUE VOCÊ VAI <span className="text-red-600">DOMINAR:</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {learningPoints.map((point, i) => (
                    <div key={i} className="text-left p-10 bg-black rounded-[40px] border border-white/5 hover:border-red-600/50 transition-all flex flex-col group">
                        <div className="text-5xl font-black text-white/5 mb-6 group-hover:text-red-600/20">0{i+1}</div>
                        <h4 className="text-xl font-black mb-4 uppercase italic text-white tracking-tight">{point.title}</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed">{point.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 7: Para quem é / Para quem NÃO é */}
      <section className="py-32 bg-black px-6 border-y border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
            <div className="bg-zinc-900/40 p-12 rounded-[50px] border border-green-500/10">
                <div className="flex items-center gap-4 mb-10">
                    <CheckCircle2 className="text-green-500" size={32} />
                    <h3 className="text-2xl font-black uppercase italic">É para você se:</h3>
                </div>
                <ul className="space-y-6 text-zinc-400 font-bold uppercase text-xs tracking-widest">
                    <li>✓ Quer uma renda extra sem aparecer</li>
                    <li>✓ É iniciante total no digital</li>
                    <li>✓ Busca um método prático e direto</li>
                    <li>✓ Quer aproveitar a onda dos cortes</li>
                </ul>
            </div>
            <div className="bg-zinc-900/40 p-12 rounded-[50px] border border-red-500/10">
                <div className="flex items-center gap-4 mb-10">
                    <XCircle className="text-red-600" size={32} />
                    <h3 className="text-2xl font-black uppercase italic">NÃO é para você se:</h3>
                </div>
                <ul className="space-y-6 text-zinc-600 font-bold uppercase text-xs tracking-widest">
                    <li>✕ Busca dinheiro fácil sem esforço</li>
                    <li>✕ É apenas um curioso 'comprador de curso'</li>
                    <li>✕ Não está disposto a aplicar o que aprender</li>
                    <li>✕ Gosta de desculpas para não ter sucesso</li>
                </ul>
            </div>
        </div>
      </section>

      {/* 8 & 9: Prova, Autoridade e Quebra de Objeções */}
      <section className="py-32 bg-black px-6">
        <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-white text-black px-6 py-1.5 rounded-full font-black text-[10px] mb-8 uppercase tracking-widest">Validação Profissional</div>
            <h2 className="text-3xl md:text-5xl font-black mb-12 uppercase italic leading-none">
                MÉTODO TESTADO NA <span className="text-red-600">PRÁTICA</span>, <br /> NÃO EM TEORIA.
            </h2>
            <p className="text-zinc-500 text-lg mb-16 italic">"Eu não ensino o que li em livros. Eu ensino o que faço todos os dias para gerar milhões de visualizações e lucros reais."</p>
            
            <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="flex gap-4">
                    <Zap className="text-red-600 shrink-0" size={24} />
                    <div>
                        <h5 className="font-black text-white uppercase italic mb-2">"Não sei editar"</h5>
                        <p className="text-zinc-600 text-sm">Eu te entrego o caminho das pedras. Com o celular na mão, você faz o que editores profissionais levam horas.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <Zap className="text-red-600 shrink-0" size={24} />
                    <div>
                        <h5 className="font-black text-white uppercase italic mb-2">"Não tenho PC bom"</h5>
                        <p className="text-zinc-600 text-sm">Esqueça computadores caros. O Método Corte é 100% aplicável apenas com seu smartphone.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 10, 11, 12, 13, 14: Oferta, Valor, Escassez e CTA Principal */}
      <section id="preço" className="py-32 bg-black px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
            
            <div className="relative bg-zinc-900 border-[3px] border-red-600 rounded-[60px] p-8 md:p-20 shadow-[0_0_100px_rgba(220,38,38,0.2)]">
                
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-600 text-white font-black px-10 py-3 rounded-full text-xs md:text-sm uppercase tracking-[0.3em] shadow-xl animate-pulse">
                    OFERTA POR TEMPO LIMITADO
                </div>

                <h3 className="text-3xl md:text-5xl font-black mb-12 uppercase italic tracking-tighter text-white">
                    ACESSO COMPLETO AO <span className="text-red-600">MÉTODO CORTE</span>
                </h3>

                <div className="space-y-6 mb-16 text-left max-w-sm mx-auto">
                    {[
                        "Acesso Vitalício ao Método Corte",
                        "Pack Exclusivo de Overlays e SFX",
                        "Minha Lista de Fontes de Ouro",
                        "Comunidade de Alunos VIP",
                        "Atualizações Constantes"
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4 text-xs md:text-sm font-black uppercase italic text-zinc-300">
                            <CheckCircle2 className="text-red-600" size={20} />
                            {item}
                        </div>
                    ))}
                </div>

                <div className="mb-12">
                    <span className="text-zinc-600 line-through text-xl font-black block mb-4 uppercase tracking-widest">De R$ 997,00</span>
                    <div className="flex items-center justify-center gap-4">
                        <span className="text-2xl md:text-3xl font-black self-start mt-4">12x</span>
                        <div className="flex flex-col">
                            <span className="text-7xl md:text-9xl font-black text-white leading-none tracking-tighter">R$ 19,70</span>
                            <span className="text-red-600 mt-4 text-lg md:text-2xl font-black uppercase italic tracking-tighter underline">Ou R$ 197,00 à vista</span>
                        </div>
                    </div>
                </div>

                <a href="https://pay.hotmart.com" className="group relative block w-full bg-red-600 hover:bg-red-700 text-white font-black py-8 rounded-[30px] text-2xl md:text-4xl transition-all transform hover:scale-[1.03] active:scale-95 shadow-[0_0_50px_rgba(220,38,38,0.4)] mb-10 uppercase italic tracking-tighter overflow-hidden">
                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    QUERO COMEÇAR AGORA!
                </a>

                <div className="flex items-center justify-center gap-4 text-zinc-600 text-[10px] md:text-xs font-black uppercase tracking-widest">
                    <Lock size={16} /> Pagamento 100% Seguro & Criptografado
                </div>
            </div>

            {/* 13: Garantia (Risco Zero) */}
            <div className="mt-20 flex flex-col items-center">
                <img src="https://cdn-icons-png.flaticon.com/512/2641/2641324.png" className="h-24 w-24 invert mb-6 opacity-80" alt="7 Dias Garantia" />
                <h4 className="text-2xl font-black uppercase italic text-white mb-4">RISCO ZERO PARA VOCÊ</h4>
                <p className="text-zinc-500 max-w-xl text-sm leading-relaxed">
                    Você tem 7 dias para testar todo o método. Se não viralizar, se não gostar da plataforma ou se simplesmente mudar de ideia, eu te devolvo 100% do valor. O risco é todo meu.
                </p>
            </div>
        </div>
      </section>

      {/* 15: FAQ */}
      <section className="py-32 bg-zinc-950 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-16 uppercase italic tracking-tighter italic">DÚVIDAS <span className="text-red-600">FREQUENTES:</span></h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group bg-zinc-900/50 rounded-3xl border border-white/5 overflow-hidden transition-all hover:border-red-600/30">
                <summary className="flex items-center justify-between p-8 cursor-pointer hover:bg-zinc-800 transition-colors list-none">
                  <span className="font-bold text-lg uppercase tracking-tight italic">{faq.question}</span>
                  <ChevronDown className="group-open:rotate-180 transition-transform text-red-600" />
                </summary>
                <div className="p-8 pt-0 text-zinc-500 border-t border-white/5 leading-relaxed text-sm font-medium">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 16 & 17: CTA Final Reforçado e Footer */}
      <footer className="py-32 bg-black border-t border-white/5 text-center px-6">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-black italic mb-8 uppercase tracking-tighter leading-none">
                VAI FICAR AÍ <br /> SÓ <span className="text-red-600">ASSISTINDO?</span>
            </h2>
            <p className="text-zinc-500 mb-12 text-lg">A oportunidade está na sua frente. O método está pronto. A decisão é sua.</p>
            
            <a href="#preço" className="inline-flex items-center gap-3 bg-white text-black font-black py-5 px-12 rounded-2xl text-xl hover:bg-red-600 hover:text-white transition-all transform active:scale-95 mb-20 uppercase italic shadow-2xl">
                SIM, EU QUERO SER UM ALUNO
                <ArrowRight size={24} />
            </a>
            
            <div className="text-[10px] text-zinc-700 font-bold space-y-6 uppercase tracking-[0.2em]">
                <div className="text-2xl font-black italic tracking-tighter text-zinc-800">
                    MÉTODO <span className="text-zinc-600">CORTE</span>
                </div>
                <p>© 2024 MÉTODO CORTE - TODOS OS DIREITOS RESERVADOS.</p>
                <p className="max-w-2xl mx-auto opacity-40 leading-relaxed">
                    ESTE SITE NÃO É DO FACEBOOK: Este site não faz parte do site do Facebook ou do Facebook Inc. Além disso, este site NÃO é endossado pelo Facebook de forma alguma. FACEBOOK é uma marca registrada da FACEBOOK, Inc.
                </p>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
