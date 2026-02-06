const animesData = [
  { id: 1, title: "Hajime no Ippo", episodes: "130+", rating: "9.1/10", desc: "أفضل أنمي ملاكمة" },
  { id: 2, title: "Ashita no Joe", episodes: "79", rating: "8.8/10", desc: "الأسطورة الكلاسيكية" },
  { id: 3, title: "Megalobox", episodes: "13", rating: "8.3/10", desc: "ملاكمة المستقبل" },
  { id: 4, title: "Baki", episodes: "Multiple", rating: "7.9/10", desc: "قتال وملاكمة" },
  { id: 5, title: "Kenichi", episodes: "50", rating: "7.8/10", desc: "فنون القتال" },
  { id: 6, title: "Rokudenashi Blues", episodes: "25", rating: "7.5/10", desc: "كلاسيكية محبوبة" }
]

export default function Animes() {
  return (
    <section id="animes" className="py-20 px-4 bg-gradient-to-b from-transparent to-red-500/5">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-4">
          <span className="boxing-gradient bg-clip-text text-transparent">أنميات الملاكمة</span>
        </h3>
        <p className="text-center text-gray-400 mb-12">أفضل الأنميات الملهمة عن الملاكمة</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {animesData.map((anime) => (
            <div key={anime.id} className="glass-effect hover-lift rounded-lg p-6 border border-red-500/20">
              <div className="h-32 bg-gradient-to-br from-purple-600 to-red-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-5xl">📺</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">{anime.title}</h4>
              <p className="text-sm text-gray-400 mb-2">الحلقات: {anime.episodes}</p>
              <p className="text-sm text-yellow-400 font-semibold mb-2">⭐ {anime.rating}</p>
              <p className="text-sm text-gray-300">{anime.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <ins className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-2768514328244833"
          data-ad-slot="9876543210"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
      </div>
    </section>
  )
}
