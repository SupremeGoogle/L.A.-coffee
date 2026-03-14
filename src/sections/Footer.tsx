import { Coffee, Heart, Instagram, Send } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: '#about', label: 'О нас' },
    { href: '#features', label: 'Удобства' },
    { href: '#menu', label: 'Меню' },
    { href: '#reviews', label: 'Отзывы' },
    { href: '#contacts', label: 'Контакты' },
  ];

  return (
    <footer className="bg-stone-950 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8 text-amber-400" />
              <span className="text-xl font-bold text-white">L.A. Coffee</span>
            </a>
            <p className="text-stone-400 text-sm leading-relaxed mb-4">
              Уютная кофейня в Калининграде с вкусным кофе от Millor, 
              тёплой атмосферой и дружелюбным персоналом.
            </p>
            <div className="flex items-center gap-2 text-stone-500 text-sm">
              <span>Сделано с</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>в Калининграде</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Контакты</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-stone-400">
                Суздальская ул., 20 к1
              </li>
              <li>
                <a
                  href="tel:+79123230657"
                  className="text-stone-400 hover:text-amber-400 transition-colors"
                >
                  +7 912 323 06 57
                </a>
              </li>
              <li className="text-stone-400">
                Ежедневно: 09:00 — 18:00
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a
                href="https://t.me/l_a_coffee"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors group"
              >
                <Send className="w-5 h-5 text-stone-400 group-hover:text-stone-900" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors group"
              >
                <Instagram className="w-5 h-5 text-stone-400 group-hover:text-stone-900" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-sm">
            © {currentYear} L.A. Coffee. Все права защищены.
          </p>
          <p className="text-stone-600 text-xs">
            Ленинградский район, Калининград
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
