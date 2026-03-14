import { MapPin, Phone, Clock, Send, Navigation } from 'lucide-react';

const Contacts = () => {
  return (
    <section id="contacts" className="py-20 lg:py-28 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full mb-4">
            Контакты
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Приходите в <span className="text-amber-400">гости</span>
          </h2>
          <p className="text-lg text-stone-400 max-w-2xl mx-auto">
            Мы ждём вас каждый день с утра до вечера
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Address Card */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-2xl p-6 border border-stone-700">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Адрес</h3>
                  <p className="text-stone-300">Суздальская улица, 20 к1</p>
                  <p className="text-stone-400 text-sm">1 этаж, Ленинградский район</p>
                  <p className="text-stone-400 text-sm">Калининград, 236003</p>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-2xl p-6 border border-stone-700">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Телефон</h3>
                  <a
                    href="tel:+79123230657"
                    className="text-stone-300 hover:text-amber-400 transition-colors text-lg"
                  >
                    +7 912 323 06 57
                  </a>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-2xl p-6 border border-stone-700">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Часы работы</h3>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-sm font-medium">Сейчас открыто</span>
                  </div>
                  <p className="text-stone-300">Ежедневно: 09:00 — 18:00</p>
                </div>
              </div>
            </div>

            {/* Telegram CTA */}
            <a
              href="https://t.me/l_a_coffee"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-6 hover:from-amber-400 hover:to-amber-500 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Send className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-stone-900 mb-1">Telegram-канал</h3>
                <p className="text-stone-800 text-sm">Подпишитесь на новости и акции</p>
              </div>
              <Navigation className="w-5 h-5 text-stone-900 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          {/* Map */}
          <div className="bg-stone-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-stone-700 h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2304.1234567890123!2d20.556924!3d54.717454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTTCsDQzJzAyLjgiTiAyMMKwMzMnMjQuOSJF!5e0!3m2!1sru!2sru!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="L.A. Coffee на карте"
              className="grayscale-[30%] hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
