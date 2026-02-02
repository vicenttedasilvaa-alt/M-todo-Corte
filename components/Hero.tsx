
import React from 'react';
import { PlayCircle, ShieldCheck, Zap, ArrowRight, Sparkles, TrendingUp, Users, Flame } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-20 px-4 overflow-hidden bg-black">
      {/* Luzes de fundo estrategicamente posicionadas */}
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-red-600/5 blur-[120px] rounded-full -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-red-900/10 blur-[150px] rounded-full -z-10"></div>
      
      <div className="max-w-6xl mx-auto text-center relative">
        
        {/* 1. Badge Superior - Placeholder de Demanda */}
        <div className="inline-flex items-center gap-2 bg-red-600 px-5 py-1.5 rounded-full text-white font-black text-[10px] md:text-xs mb-8 tracking-[0.2em] uppercase animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.4)]">
          <Flame size={14} fill="white" />
          ALTA PROCURA NESTE MOMENTO
        </div>
        
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-black leading-[1] mb-8 text-white uppercase tracking-tighter">
          DOMINE O <span className="text-red-600">MÉTODO CORTE</span> E <br className="hidden md:block" /> 
          LUCRE COM VÍDEOS VIRAIS
        </h1>
        
        <p className="text-zinc-400 text-lg md:text-2xl max-w-4xl mx-auto mb-12 leading-tight font-semibold uppercase tracking-tight">
          A Habilidade mais lucrativa do digital agora ao seu alcance. <br className="hidden md:block" /> 
          <span className="text-white">Crie, Viralize e Monetize</span> sem precisar aparecer.
        </p>

        {/* 2. Container de Vídeo Principal com Placeholders de Interesse e Views */}
        <div className="relative max-w-5xl mx-auto group">
            
            {/* Placeholder Lateral - Interesse em tempo real */}
            <div className="absolute -left-4 md:-left-12 top-10 z-20 bg-zinc-900/90 backdrop-blur-md border border-red-600/30 p-3 md:p-4 rounded-2xl shadow-2xl animate-bounce hidden sm:block">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Users className="text-red-600" size={24} />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></span>
                    </div>
                    <div className="text-left">
                        <div className="text-[10px] font-black text-red-600 uppercase">Interesse agora</div>
                        <div className="text-xs font-bold text-white leading-none">547 pessoas na página</div>
                    </div>
                </div>
            </div>

            {/* Placeholder de Visualizações alcançadas */}
            <div className="absolute -right-4 md:-right-12 bottom-10 z-20 bg-zinc-900/90 backdrop-blur-md border border-white/10 p-3 md:p-4 rounded-2xl shadow-2xl hidden sm:block">
                <div className="flex items-center gap-3">
                    <div className="bg-red-600/20 p-2 rounded-lg text-red-600">
                        <TrendingUp size={20} />
                    </div>
                    <div className="text-left">
                        <div className="text-[10px] font-black text-zinc-500 uppercase">Alcance Real</div>
                        <div className="text-xs font-bold text-white leading-none">+1.2M de Visualizações</div>
                    </div>
                </div>
            </div>

            {/* Video Player Placeholder */}
            <div className="relative aspect-video bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)]">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10 flex flex-col items-center justify-center">
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.4)] transition-transform duration-500 group-hover:scale-110">
                        <PlayCircle className="text-white fill-white ml-2" size={64} />
                    </div>
                    <span className="mt-8 text-white font-black tracking-[0.3em] uppercase text-xs md:text-sm drop-shadow-lg">Aperte o Play e veja a mágica</span>
                </div>
                <img 
                    src="https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=1600" 
                    alt="Editor Profissional" 
                    className="w-full h-full object-cover opacity-30 grayscale group-hover:opacity-50 transition-all duration-1000"
                />
            </div>
            
            {/* Barra de Prova Social Inferior ao Vídeo */}
            <div className="mt-6 flex justify-center items-center gap-4 text-[10px] md:text-xs font-black text-zinc-500 uppercase tracking-widest">
                <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                Este conteúdo já ajudou centenas de pessoas a começarem do zero
                <div className="w-2 h-2 bg-red-600 rounded-full"></div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
