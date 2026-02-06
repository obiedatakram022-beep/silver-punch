import { animesData } from '../data'

export default function Animes() {
  return (
    <section id="animes" className="py-20 px-4 bg-gradient-to-b from-transparent to-purple-500/5">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-4">
          <span className="boxing-gradient bg-clip-text text-transparent">أنميات الملاكمة الموصى بها</span>
        </h3>
        <p className="text-center text-gray-400 mb-12">اكتشف أفضل أنميات الملاكمة والقتال</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {animesData.map((anime) => (
            <div key={anime.id} className="glass-effect hover-lift rounded-lg p-6 border border-purple-500/20">
              <div className="h-32 bg-gradient-to-br from-purple-600 to-red-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-5xl">📺</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-1">{anime.title}</h4>
              <p className="text-sm text-gray-400 mb-2">{anime.arabicTitle}</p>
              <p className="text-sm text-yellow-400 font-semibold mb-3">⭐ {anime.rating}</p>
              
              <div className="mb-4 pb-4 border-b border-purple-500/20">
                <p className="text-xs text-gray-400">الحلقات: {anime.episodes}</p>
              </div>

              <p className="text-sm text-gray-300 mb-3">{anime.description}</p>
              
              <details className="text-xs">
                <summary className="text-purple-400 cursor-pointer hover:text-purple-300">
                  المزيد من المعلومات
                </summary>
                <div className="mt-2 text-gray-300 space-y-2">
                  <p><strong>الوصف:</strong> {anime.details}</p>
                  <p><strong>لماذا؟</strong> {anime.why}</p>
                </div>
              </details>
            </div>
          ))}
        </div>

        {/* إعلان AdSense */}
        <div className="mb-8">
          <ins className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-2768514328244833"
            data-ad-slot="3456789012"
            data-ad-format="auto"
            data-full-width-responsive="true"></ins>
        </div>

        {/* قسم التوصيات */}
        <div className="mt-12 glass-effect rounded-lg p-8 border border-purple-500/20">
          <h4 className="text-2xl font-bold text-white mb-4">💡 نصائح المشاهدة</h4>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-xl">1.</span>
              <span>ابدأ بـ Hajime no Ippo إذا كنت مبتدئاً - إنه الأفضل للبدء</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-xl">2.</span>
              <span>شاهد Ashita no Joe للحصول على تجربة كلاسيكية حقيقية</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-xl">3.</span>
              <span>جرب Megalobox إذا أردت شيئاً مختلفاً وحديثاً</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-xl">4.</span>
              <span>كل أنمي له سحره الخاص - استمتع برحلتك!</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
