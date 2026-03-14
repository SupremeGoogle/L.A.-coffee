import { Coffee, UtensilsCrossed, CupSoda, Truck } from 'lucide-react';

const About = () => {
  const categories = [
    {
      icon: UtensilsCrossed,
      title: 'Меню',
      items: ['Пироги', 'Пончики', 'Блины', 'Сэндвичи', 'Бутерброды'],
    },
    {
      icon: CupSoda,
      title: 'Напитки',
      items: ['Кофе с собой', 'Глинтвейн', 'Чай с собой', 'Свежевыжатые соки', 'Какао', 'Лимонад'],
    },
    {
      icon: Coffee,
      title: 'Кофе',
      items: ['Раф', 'Латте', 'Капучино', 'Флэт Уайт', 'Американо', 'Эспрессо'],
    },
    {
      icon: Truck,
      title: 'Доставка',
      items: ['Кофе с доставкой', 'Заказ онлайн', 'Быстрая доставка'],
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 text-sm font-medium rounded-full mb-4">
            О кофейне
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-6">
            Место, где <span className="text-amber-600">вкусно</span> и <span className="text-amber-600">уютно</span>
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Небольшая кофейня на районе с тремя столиками. Мы готовим вкусный кофе от Millor 
            по средним ценам города. Персонал вежливый, атмосфера тёплая и домашняя.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { value: '43+', label: 'Отзывов' },
            { value: '10', label: 'Мест' },
            { value: '400₽', label: 'Средний чек' },
            { value: '2', label: 'Мин от метро' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
            >
              <div className="text-3xl sm:text-4xl font-bold text-amber-600 mb-2">{stat.value}</div>
              <div className="text-stone-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <category.icon className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-stone-800 mb-3">{category.title}</h3>
              <ul className="space-y-1.5">
                {category.items.map((item, i) => (
                  <li key={i} className="text-stone-500 text-sm flex items-center gap-2">
                    <span className="w-1 h-1 bg-amber-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
