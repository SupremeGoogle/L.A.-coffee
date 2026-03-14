import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const Menu = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const menuImages = [
    { src: '/images/menu1.png', alt: 'Меню кофейни L.A. Coffee - страница 1' },
    { src: '/images/menu2.png', alt: 'Меню кофейни L.A. Coffee - страница 2' },
    { src: '/images/menu3.png', alt: 'Меню кофейни L.A. Coffee - страница 3' },
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % menuImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + menuImages.length) % menuImages.length);
  };

  const coffeeItems = [
    { name: 'Раф', sizes: '350/450мл', price: '180/210₽' },
    { name: 'Латте', sizes: '350/450мл', price: '160/180₽' },
    { name: 'Капучино', sizes: '250/350/450мл', price: '120/140/160₽' },
    { name: 'Флэт Уайт', sizes: '250мл', price: '170₽' },
    { name: 'Американо', sizes: '160/300мл', price: '100/120₽' },
    { name: 'Эспрессо/Доппио', sizes: '30/60мл', price: '100/120₽' },
    { name: 'Матча Латте', sizes: '350/450мл', price: '210/230₽' },
    { name: 'Мокачино', sizes: '250/350мл', price: '160/190₽' },
  ];

  return (
    <section id="menu" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 text-sm font-medium rounded-full mb-4">
            Меню
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-6">
            Наше <span className="text-amber-600">меню</span>
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Вкусный кофе от Millor, свежая выпечка и освежающие напитки
          </p>
        </div>

        {/* Menu Images Carousel */}
        <div className="relative max-w-3xl mx-auto mb-16">
          <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-200">
            <div className="aspect-[4/3] relative">
              <img
                src={menuImages[currentImage].src}
                alt={menuImages[currentImage].alt}
                className="w-full h-full object-contain bg-stone-100 cursor-pointer"
                onClick={() => setIsModalOpen(true)}
              />
              <button
                onClick={() => setIsModalOpen(true)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
              >
                <ZoomIn className="w-5 h-5 text-stone-700" />
              </button>
            </div>

            {/* Navigation */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 text-stone-700" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 text-stone-700" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {menuImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentImage ? 'bg-amber-500 w-8' : 'bg-stone-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Coffee Menu Grid */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-stone-800 text-center mb-8">Кофе</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {coffeeItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
              >
                <div>
                  <h4 className="font-semibold text-stone-800">{item.name}</h4>
                  <span className="text-sm text-stone-500">{item.sizes}</span>
                </div>
                <span className="font-bold text-amber-600">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-stone-900/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <div className="relative max-w-4xl w-full">
              <img
                src={menuImages[currentImage].src}
                alt={menuImages[currentImage].alt}
                className="w-full rounded-2xl"
              />
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute -top-12 right-0 text-white hover:text-amber-400 transition-colors"
              >
                Закрыть
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
