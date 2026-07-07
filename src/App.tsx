import { useEffect, useState, useRef } from 'react';
import { Play, Pause, Check, Shield, Volume2, Sparkles, Smartphone, ChevronRight, X, Headphones, CreditCard, Lock } from 'lucide-react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [hotmartLoaded, setHotmartLoaded] = useState(false);
  const [hotmartTimeout, setHotmartTimeout] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Hotmart sales funnel dynamic script load
  useEffect(() => {
    const timer = setTimeout(() => {
      // If after 3 seconds hotmart is not initialized, we show high-fidelity backup
      if (!(window as any).checkoutElements) {
        setHotmartTimeout(true);
      }
    }, 3000);

    const scriptId = 'hotmart-elements-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    const initHotmart = () => {
      // @ts-ignore
      if (window.checkoutElements) {
        try {
          // @ts-ignore
          window.checkoutElements.init('salesFunnel').mount('#hotmart-sales-funnel');
          setHotmartLoaded(true);
        } catch (err) {
          console.warn('Hotmart mounting issue:', err);
          setHotmartTimeout(true);
        }
      } else {
        setHotmartTimeout(true);
      }
    };

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";
      script.async = true;
      script.onload = () => {
        initHotmart();
      };
      script.onerror = () => {
        setHotmartTimeout(true);
      };
      document.body.appendChild(script);
    } else {
      if ((window as any).checkoutElements) {
        initHotmart();
      } else {
        script.addEventListener('load', initHotmart);
      }
    }

    return () => {
      clearTimeout(timer);
    };
  }, []);

  // Handle simulated audio play timeline
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 60) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // Use simulated luxury background melody or click sound
    if (audioRef.current) {
      if (!isPlaying) {
        audioRef.current.play().catch(() => {
          // Fallback if browser blocks autoplay/interaction sound
        });
      } else {
        audioRef.current.pause();
      }
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#333333] font-sans antialiased selection:bg-[#D4AF37]/20 selection:text-[#333333] overflow-x-hidden">
      {/* Invisible luxury background audio to make the player interactive */}
      <audio 
        ref={audioRef} 
        src="https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav" 
        loop 
        preload="auto"
      />

      {/* Top Banner - Subtle & Luxury */}
      <div className="w-full bg-[#333333] text-[#F9F8F5] text-center py-2 px-4 text-[10px] sm:text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-2">
        <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse shrink-0" />
        <span>Adiciona um Mimo Extra ao teu Pedido • Oferta Única</span>
      </div>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10 md:py-20 flex flex-col items-center">
        
        {/* Lead de Interrupção */}
        <div id="lead-interruption" className="text-center mb-6 w-full">
          <span className="inline-block bg-[#D4AF37]/10 text-[#a38121] border border-[#D4AF37]/20 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-1 max-w-full text-center">
            Aguarda! As tuas mãos vão estar ocupadas, mas os teus ouvidos podem estar a lucrar
          </span>
        </div>

        {/* Headline de Conveniência */}
        <h1 id="main-headline" className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center text-[#333333] font-normal tracking-tight leading-tight mb-5 px-1">
          O Teu Atelier <br className="hidden sm:inline" />
          <span className="italic text-[#D4AF37] font-medium font-serif">nos Teus Ouvidos.</span>
        </h1>

        {/* Subheadline */}
        <p id="subheadline" className="text-center text-gray-600 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed mb-10 font-light px-1">
          Garante a companhia da <strong className="font-medium text-[#333333]">Maria João Silva</strong> nesta imersão em áudio de 60 minutos. Descobre os segredos e insights que não estão no papel, enquanto terminas a tua mala de hoje.
        </p>

        {/* Mockup Visual & Interactive Player Container */}
        <div id="mockup-player-container" className="w-full bg-white rounded-2xl sm:rounded-3xl border border-gray-100/80 shadow-[0_12px_40px_rgba(0,0,0,0.02)] p-4 sm:p-6 md:p-8 mb-10 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(212,175,55,0.06)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
            
            {/* Visual iPhone/Podcast Mockup */}
            <div className="relative group overflow-hidden rounded-xl sm:rounded-2xl bg-[#F9F8F5] p-2 sm:p-3 border border-gray-100 flex items-center justify-center">
              <img 
                src="https://i.postimg.cc/x1drh2Dv/podcast-mockup-1783400829082.jpg" 
                alt="Podcast Atelier nos Teus Ouvidos" 
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover rounded-lg sm:rounded-xl shadow-sm transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-[#333333]/90 text-[#F9F8F5] text-[9px] sm:text-[10px] tracking-widest uppercase font-mono px-2 py-0.5 sm:py-1 rounded-full flex items-center gap-1.5 shadow-lg backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-ping"></span>
                <span>Áudio HD</span>
              </div>
            </div>

            {/* Simulated Luxury Interactive Audio Player */}
            <div className="flex flex-col justify-between h-full py-1">
              <div>
                <span className="text-[10px] sm:text-[11px] tracking-widest uppercase text-gray-400 font-semibold block mb-1 text-center md:text-left">
                  Audição Imediata
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#333333] font-medium leading-snug mb-1 text-center md:text-left">
                  Atelier nos Teus Ouvidos
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mb-5 flex items-center justify-center md:justify-start gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  Com Maria João Silva • 60 min de Imersão
                </p>

                {/* Aesthetic Visual Equalizer Spectrum */}
                <div className="bg-[#F9F8F5] rounded-xl p-3 sm:p-4 border border-gray-100/80 mb-5 relative overflow-hidden">
                  <div className="flex items-end justify-center md:justify-between h-8 gap-[2px] sm:gap-[3px] px-0.5">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28].map((index) => {
                      // Generate random animation delay and height
                      const delay = (index * 0.08).toFixed(2);
                      const baseHeight = Math.floor(Math.sin(index * 0.5) * 12) + 16;
                      return (
                        <span 
                          key={index} 
                          className={`w-[2px] sm:w-1 rounded-full bg-[#D4AF37] transition-all duration-300 ${index > 18 ? 'hidden sm:inline-block' : 'inline-block'}`}
                          style={{ 
                            height: `${baseHeight}px`,
                            opacity: 0.9,
                            animation: `bounceVisualizer 1.2s ease-in-out infinite alternate`,
                            animationDelay: `${delay}s`
                          }}
                        />
                      );
                    })}
                  </div>
                  <style>{`
                    @keyframes bounceVisualizer {
                      0% { transform: scaleY(0.4); }
                      100% { transform: scaleY(1.3); }
                    }
                  `}</style>
                </div>

                {/* Progress bar */}
                <div className="mb-4">
                  <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                    <div 
                      className="bg-[#D4AF37] h-full transition-all duration-1000 ease-linear"
                      style={{ width: `35%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] sm:text-[11px] text-gray-400 font-mono mt-1.5">
                    <span>21:04</span>
                    <span>60:00</span>
                  </div>
                </div>
              </div>

              {/* Player Controls */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => {
                    const el = document.getElementById('offer-checkout-box');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                  className="flex-1 bg-[#333333] hover:bg-[#444444] active:scale-[0.98] text-[#F9F8F5] rounded-xl py-3 px-4 sm:px-5 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-medium transition-all shadow-md"
                >
                  <Play className="w-3.5 h-3.5 text-[#D4AF37]" fill="#D4AF37" />
                  <span>Ouvir agora</span>
                </button>
                <div className="bg-[#F9F8F5] border border-gray-100 p-3 rounded-xl text-gray-400 hover:text-[#D4AF37] transition-colors cursor-help group relative">
                  <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-2 w-48 bg-[#333333] text-[#F9F8F5] text-[10px] sm:text-xs text-center py-1.5 px-2 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-lg pointer-events-none">
                    Podes escutar no teu telemóvel a qualquer hora
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-center md:text-left text-gray-400 italic mt-3">
                🎧 Ativa o som do teu dispositivo para escutar a mentora.
              </p>
            </div>

          </div>
        </div>

        {/* O que vais ouvir (Bullet Points) */}
        <div id="features-section" className="w-full mb-12">
          <h2 className="font-serif text-2xl md:text-3xl text-[#333333] text-center font-normal mb-8 tracking-tight">
            O que vais ouvir neste Podcast exclusivo:
          </h2>
          
          <div className="space-y-4 max-w-xl mx-auto">
            
            {/* Bullet 1 */}
            <div className="bg-white border border-gray-100/80 p-5 rounded-2xl flex gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:border-[#D4AF37]/30 transition-colors">
              <div className="w-6 h-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 text-[#D4AF37] font-bold text-sm mt-0.5">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-sm md:text-base text-[#333333] mb-1">
                  Insights de Elite
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Como pensar como uma dona de boutique de luxo e não apenas como artesã, elevando o posicionamento do teu negócio.
                </p>
              </div>
            </div>

            {/* Bullet 2 */}
            <div className="bg-white border border-gray-100/80 p-5 rounded-2xl flex gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:border-[#D4AF37]/30 transition-colors">
              <div className="w-6 h-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 text-[#D4AF37] font-bold text-sm mt-0.5">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-sm md:text-base text-[#333333] mb-1">
                  Tutoriais Narrados
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Dicas extras de acabamento requintado em <strong className="font-medium text-[#333333]">trapilho</strong> para justificares cobrar mais de 150€ por cada mala criada por ti.
                </p>
              </div>
            </div>

            {/* Bullet 3 */}
            <div className="bg-white border border-gray-100/80 p-5 rounded-2xl flex gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:border-[#D4AF37]/30 transition-colors">
              <div className="w-6 h-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 text-[#D4AF37] font-bold text-sm mt-0.5">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-sm md:text-base text-[#333333] mb-1">
                  Mentoria de Bolso
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  1 hora de conteúdo puramente estratégico para ouvires diretamente no teu <strong className="font-medium text-[#333333]">telemóvel</strong> onde e quando quiseres, otimizando o teu tempo.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Hotmart Integration & Offer Box */}
        <div id="offer-checkout-box" className="w-full bg-white rounded-2xl sm:rounded-3xl border-2 border-[#D4AF37] p-4 sm:p-6 md:p-10 shadow-[0_20px_50px_rgba(212,175,55,0.1)] text-center relative overflow-hidden mb-8">
          
          {/* Luxury Ribbon Accent */}
          <div className="absolute top-0 right-1/2 translate-x-1/2 bg-[#D4AF37] text-[#F9F8F5] text-[9px] sm:text-[10px] tracking-widest font-bold uppercase py-1 px-5 sm:px-6 rounded-b-xl shadow-sm whitespace-nowrap">
            Oferta Imperdível
          </div>

          <div className="mt-6 mb-5">
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D4AF37] font-bold block mb-1">
              Oferta de Mimo Exclusiva
            </span>
            <div className="flex items-center justify-center gap-2 sm:gap-3 mt-1">
              <span className="text-gray-400 line-through text-base sm:text-lg md:text-xl font-light">
                €47,00
              </span>
              <span className="text-[#333333] text-2xl sm:text-4xl md:text-5xl font-serif font-semibold">
                €17,90
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
              Pagamento único. Acesso imediato para sempre.
            </p>
          </div>

          <div className="border-t border-b border-gray-100 py-4 sm:py-6 my-4 sm:my-6 text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed px-1">
            Adiciona agora este podcast ao teu pedido principal com apenas um clique. Aprovado de forma totalmente segura pela Hotmart por <strong className="text-[#333333] font-semibold">MB Way</strong>, Cartão de Crédito ou Multibanco.
          </div>

          {/* HOTMART - Sales Funnel Widget */}
          <div className="my-4 sm:my-6 min-h-[60px] w-full flex flex-col items-center justify-center overflow-hidden">
            
            {/* Sales funnel container with full width and responsive wrapper */}
            <div 
              id="hotmart-sales-funnel" 
              className="w-full max-w-full overflow-hidden rounded-xl flex justify-center items-center [&_iframe]:w-full [&_iframe]:max-w-full [&_iframe]:border-0 [&_iframe]:mx-auto"
            ></div>

            {/* High-Fidelity Interactive Fallback UI in case widget does not load or during sandboxing */}
            {(!hotmartLoaded || hotmartTimeout) && (
              <div className="w-full max-w-md mx-auto p-3 sm:p-4 bg-[#F9F8F5] border border-dashed border-gray-200 rounded-xl sm:rounded-2xl flex flex-col items-center">
                <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-gray-400 mb-2 sm:mb-3 block">
                  Botão de Compra Segura Directa
                </span>
                <button 
                  onClick={() => {
                    // Simulate hotmart check action
                    alert("A processar a tua adesão 'One-Click' via Hotmart...");
                  }}
                  className="w-full bg-[#D4AF37] hover:bg-[#bfa132] active:scale-[0.99] text-white font-medium py-3.5 px-4 sm:px-6 rounded-lg sm:rounded-xl transition-all shadow-[0_4px_15px_rgba(212,175,55,0.25)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.35)] flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Lock className="w-4 h-4" />
                  <span>Sim, Adicionar ao Meu Pedido (€17,90)</span>
                </button>
                <div className="flex flex-wrap justify-center items-center gap-2 mt-3 text-[9px] sm:text-[10px] text-gray-400">
                  <span className="flex items-center gap-1 font-semibold">🔒 Compra Segura MB Way</span>
                  <span className="hidden sm:inline">•</span>
                  <span>7 Dias de Garantia</span>
                </div>
              </div>
            )}
          </div>

          {/* Discreet Decline Link */}
          <div className="mt-6 sm:mt-8">
            <button 
              onClick={() => setShowDeclineModal(true)}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors underline underline-offset-4 decoration-gray-300 hover:decoration-red-400"
            >
              Não, prefiro aprender sozinha e perder os segredos de elite
            </button>
          </div>

        </div>

        {/* 7-Days Guarantee Block */}
        <div id="guarantee-block" className="w-full bg-[#F4F2EC] border border-[#e5dec9] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 max-w-xl mx-auto shadow-sm">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white border border-[#D4AF37]/40 flex items-center justify-center shrink-0 text-[#D4AF37] shadow-sm">
            <Shield className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />
          </div>
          <div>
            <h4 className="font-serif text-base sm:text-lg text-[#333333] font-medium mb-1 text-center sm:text-left">
              O risco é meu, o lucro é teu
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed text-center sm:text-left">
              Garante o teu acesso sem medos. Tens <strong className="font-semibold text-[#333333]">7 dias de garantia total</strong> para testar a mentoria de áudio. Se não sentires que os conselhos elevam o teu atelier, devolvo-te cada cêntimo. Sem perguntas.
            </p>
          </div>
        </div>

        {/* Subtle Footer with credentials */}
        <footer className="w-full text-center mt-20 text-[10px] text-gray-400 border-t border-gray-100 pt-8 max-w-md mx-auto space-y-2">
          <p className="tracking-wider uppercase font-medium">Atelier Maria João Silva © 2026</p>
          <p>
            Processado com segurança via Hotmart. Acesso imediato através da tua área de membros. <br />
            Suporte dedicado em geral@mariajoaosilva.pt
          </p>
          <div className="flex justify-center items-center gap-3 text-gray-300 pt-2 font-mono">
            <span>SSL SECURE</span>
            <span>•</span>
            <span>MB WAY</span>
            <span>•</span>
            <span>COMPRA SEGURA 100%</span>
          </div>
        </footer>

      </main>

      {/* Discreet Decline Confirmation Modal */}
      {showDeclineModal && (
        <div className="fixed inset-0 bg-[#333333]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-gray-100 relative animate-scale-up">
            <button 
              onClick={() => setShowDeclineModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-[#D4AF37] flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg text-[#333333] font-medium mb-2">
                Tens a certeza que queres recusar?
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed mb-6">
                Este preço de <strong className="text-gray-700">€17,90</strong> é exclusivo para esta página de upsell. Se saíres agora, só poderás adquirir o podcast pelo valor normal de <strong className="text-gray-700">€47,00</strong>. Não queres poupar 29,10€ e ouvir enquanto crias?
              </p>

              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => {
                    setShowDeclineModal(false);
                    // Scroll smoothly to checkout
                    const el = document.getElementById('offer-checkout-box');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-[#333333] hover:bg-[#444444] text-[#F9F8F5] text-xs font-semibold py-3 rounded-xl transition-all"
                >
                  Sim, quero aproveitar por €17,90
                </button>
                <button 
                  onClick={() => setShowDeclineModal(false)}
                  className="w-full bg-gray-50 hover:bg-gray-100 text-gray-500 text-xs py-2.5 rounded-xl transition-all"
                >
                  Não, prefiro continuar sem o podcast
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
