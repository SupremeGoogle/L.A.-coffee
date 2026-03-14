import { Star, Quote, CheckCircle2 } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: 'Дарья Ложкина',
      visits: '2 посещения',
      date: '7 июля 2025',
      text: 'Небольшая кофейня на районе буквально на три столика. Вкусный кофе от Миллор, ценник средний по городу. Персонал вежливый, туалет чистый)',
      rating: 5,
      verified: true,
    },
    {
      name: 'Валера Макентош',
      visits: '',
      date: '18 мая 2025',
      text: 'Отличный кофе, хорошая цена, классный персонал',
      rating: 5,
      verified: false,
    },
    {
      name: 'Kristina Kashina',
      visits: '1 посещение',
      date: '8 апреля 2025',
      text: 'Уютно, вкусно. Приятная девушка-бариста.',
      rating: 5,
      verified: true,
    },
    {
      name: 'Дарья Сильванович',
      visits: '',
      date: '17 марта 2025',
      text: 'Вкусный кофе!',
      rating: 5,
      verified: false,
    },
    {
      name: 'Оксана П',
      visits: '',
      date: '18 января 2025',
      text: 'Хороший кофе, приятный бариста',
      rating: 5,
      verified: false,
    },
    {
      name: 'Алина Куршева',
      visits: '',
      date: '3 декабря 2024',
      text: 'Вкусный кофе, с пенкой как я люблю, отличное место!',
      rating: 5,
      verified: false,
    },
    {
      name: 'Умид Кудрин',
      visits: '',
      date: '25 ноября 2024',
      text: 'Этот кофе меня порадовал, спасибо, очень приятно))',
      rating: 5,
      verified: false,
    },
    {
      name: 'Ольга Иванова',
      visits: '',
      date: '20 ноября 2024',
      text: 'Отличное место. Шикарное обслуживание. Очень приятные работники! Особенно в общении. Мило, и уютно. Кофе очень вкусный. Зайду еще обязательно',
      rating: 5,
      verified: false,
    },
    {
      name: 'Alena Belyaeva',
      visits: '1 посещение',
      date: '12 сентября 2024',
      text: 'Очень уютное кафе. Вкусный кофе, чаи, какао и десерты. Очень рады, что вы открылись рядом с нами всегда вежливый приятный персонал',
      rating: 5,
      verified: true,
    },
  ];

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 text-sm font-medium rounded-full mb-4">
            Отзывы
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-6">
            Что говорят <span className="text-amber-600">наши гости</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-stone-600 font-medium">5.0 из 5</span>
            <span className="text-stone-400">•</span>
            <span className="text-stone-500">43 отзыва</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-stone-50 rounded-2xl p-6 border border-stone-100 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-amber-200 mb-4 group-hover:text-amber-300 transition-colors" />

              {/* Rating */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-stone-700 mb-4 leading-relaxed">{review.text}</p>

              {/* Author */}
              <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-stone-800">{review.name}</span>
                    {review.verified && (
                      <span title="Отзыв подтверждён">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      </span>
                    )}
                  </div>
                  {review.visits && (
                    <span className="text-xs text-stone-500">{review.visits}</span>
                  )}
                </div>
                <span className="text-xs text-stone-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-stone-500 mb-4">Приходите и оставьте свой отзыв!</p>
          <a
            href="https://2gis.ru/kaliningrad/firm/70000001080231268"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-stone-800 hover:bg-stone-900 text-white font-medium rounded-full transition-colors"
          >
            Оставить отзыв на 2GIS
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
