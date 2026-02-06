import { useState } from 'react'

const boxersData = [
  {
    id: 1,
    name: "Oleksandr Usyk",
    nationality: "🇺🇦 أوكرانيا",
    age: 37,
    weight_class: "Heavyweight",
    titles: "WBA, WBC, WBO, IBO",
    record: "22-0",
    bio: "أفضل ملاكم في العالم حالياً"
  },
  {
    id: 2,
    name: "Naoya Inoue",
    nationality: "🇯🇵 اليابان",
    age: 31,
    weight_class: "Super Bantamweight",
    titles: "WBA, WBC, IBF, WBO",
    record: "27-0",
    bio: "الملاكم الياباني الأسطوري"
  },
  {
    id: 3,
    name: "Terence Crawford",
    nationality: "🇺🇸 أمريكا",
    age: 36,
    weight_class: "Welterweight",
    titles: "WBA, WBC, WBO",
    record: "40-0",
    bio: "بطل أمريكي لا يهزم"
  },
  {
    id: 4,
    name: "Muhammad Ali",
    nationality: "🇺🇸 أمريكا",
    age: "توفي 2016",
    weight_class: "Heavyweight",
    titles: "Heavyweight Champion",
    record: "56-5",
    bio: "أعظم ملاكم في التاريخ"
  },
  {
    id: 5,
    name: "Canelo Alvarez",
    nationality: "🇲🇽 المكسيك",
    age: 34,
    weight_class: "Super Middleweight",
    titles: "WBA, WBC, WBO",
    record: "61-2-2",
    bio: "الملاكم المكسيكي الأسطوري"
  },
  {
    id: 6,
    name: "Artur Beterbiev",
    nationality: "🇷🇺 روسيا",
    age: 35,
    weight_class: "Light Heavyweight",
    titles: "WBA, WBC, WBO",
    record: "19-0",
    bio: "قوة ضاربة في الملاكمة"
  }
]

export default function Boxers() {
  const [selectedBoxer, setSelectedBoxer] = useState(null)

  return (
    <section id="boxers" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-4">
          <span className="boxing-gradient bg-clip-text text-transparent">أفضل الملاكمين</span>
        </h3>
        <p className="text-center text-gray-400 mb-12">استكشف أفضل الملاكمين في العالم</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {boxersData.map((boxer) => (
            <div
              key={boxer.id}
              onClick={() => setSelectedBoxer(boxer)}
              className="glass-effect hover-lift rounded-lg p-6 cursor-pointer border border-red-500/20 hover:border-red-500/50"
            >
              <div className="mb-4 h-40 bg-gradient-to-br from-red-600 to-red-900 rounded-lg flex items-center justify-center">
                <span className="text-6xl">🥊</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">{boxer.name}</h4>
              <p className="text-sm text-gray-400 mb-1">{boxer.nationality}</p>
              <p className="text-sm text-red-400 font-semibold">{boxer.weight_class}</p>
              <p className="text-xs text-gray-500 mt-2">{boxer.bio}</p>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedBoxer && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="glass-effect rounded-lg max-w-md w-full p-8 border border-red-500/30">
              <button
                onClick={() => setSelectedBoxer(null)}
                className="float-right text-2xl text-gray-400 hover:text-white"
              >
                ✕
              </button>
              <div className="h-40 bg-gradient-to-br from-red-600 to-red-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-6xl">🥊</span>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">{selectedBoxer.name}</h4>
              <div className="space-y-3 text-sm">
                <p><span className="text-red-400">الجنسية:</span> {selectedBoxer.nationality}</p>
                <p><span className="text-red-400">العمر:</span> {selectedBoxer.age}</p>
                <p><span className="text-red-400">الفئة:</span> {selectedBoxer.weight_class}</p>
                <p><span className="text-red-400">البطولات:</span> {selectedBoxer.titles}</p>
                <p><span className="text-red-400">السجل:</span> {selectedBoxer.record}</p>
                <p className="pt-4 text-gray-300">{selectedBoxer.bio}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AdSense Ad */}
      <div className="mt-12 text-center">
        <ins className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-2768514328244833"
          data-ad-slot="1234567890"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
      </div>
    </section>
  )
}
