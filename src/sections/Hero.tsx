import { MapPin, Clock, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 backdrop-blur-sm rounded-full border border-amber-500/30 mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-amber-300 text-sm font-medium">Сейчас открыто</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          <span className="text-amber-400">L.A.</span> Coffee
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-stone-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Уютная кофейня в самом сердце Калининграда. 
          Вкусный кофе, тёплая атмосфера и дружелюбный персонал.
        </p>

        {/* Info Cards */}
        <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <MapPin className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <p className="text-stone-300 text-sm">Суздальская ул., 20 к1</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <Clock className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <p className="text-stone-300 text-sm">09:00 — 18:00</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <Phone className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <p className="text-stone-300 text-sm">+7 912 323 06 57</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-stone-900 font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/25"
          >
            Посмотреть меню
          </a>
          <a
            href="https://t.me/l_a_coffee"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full border border-white/20 transition-all duration-300 hover:scale-105"
          >
            Telegram-канал
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-amber-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
