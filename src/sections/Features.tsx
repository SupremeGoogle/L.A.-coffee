import { 
  Package, 
  Baby, 
  Gamepad2, 
  Dog, 
  CreditCard, 
  Banknote, 
  Smartphone, 
  QrCode,
  Accessibility,
  DoorOpen,
  Car
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Package,
      title: 'Заказ навынос',
      description: 'Возьмите кофе с собой',
    },
    {
      icon: Baby,
      title: 'Детский уголок',
      description: 'Удобно с детьми',
    },
    {
      icon: Gamepad2,
      title: 'Настольные игры',
      description: 'Развлечения для компании',
    },
    {
      icon: Dog,
      title: 'Можно с собакой',
      description: 'Мы любим питомцев',
    },
    {
      icon: Accessibility,
      title: 'Пандус',
      description: 'Доступный вход',
    },
    {
      icon: DoorOpen,
      title: 'Доступная среда',
      description: 'Для людей с инвалидностью',
    },
    {
      icon: Car,
      title: '9 парковок',
      description: 'Рядом с кофейней',
    },
  ];

  const payments = [
    { icon: CreditCard, title: 'Оплата картой' },
    { icon: Banknote, title: 'Наличный расчёт' },
    { icon: Smartphone, title: 'Перевод с карты' },
    { icon: QrCode, title: 'Оплата по QR' },
  ];

  return (
    <section id="features" className="py-20 lg:py-28 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-amber-500/20 text-amber-400 text-sm font-medium rounded-full mb-4">
            Удобства
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Всё для вашего <span className="text-amber-400">комфорта</span>
          </h2>
          <p className="text-lg text-stone-400 max-w-2xl mx-auto">
            Мы позаботились о каждой детали, чтобы ваш визит был максимально приятным
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-stone-800/50 backdrop-blur-sm rounded-2xl p-6 border border-stone-700 hover:border-amber-500/50 hover:bg-stone-800 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-stone-700 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                <feature.icon className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-stone-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="bg-stone-800/30 rounded-3xl p-8 border border-stone-700">
          <h3 className="text-xl font-semibold text-white text-center mb-8">Способы оплаты</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {payments.map((payment, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-stone-700/50 transition-colors"
              >
                <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center">
                  <payment.icon className="w-6 h-6 text-amber-400" />
                </div>
                <span className="text-stone-300 text-sm font-medium text-center">{payment.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Transport */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-3 bg-stone-800/50 rounded-full px-6 py-3 border border-stone-700">
            <span className="w-2 h-2 bg-green-400 rounded-full" />
            <span className="text-stone-300 text-sm">
              <span className="text-white font-medium">Благовещенская</span> — 2 мин (200 м)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
