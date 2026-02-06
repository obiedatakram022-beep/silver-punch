export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6">
          <h2 className="text-5xl md:text-7xl font-bold">
            <span className="boxing-gradient bg-clip-text text-transparent">
              اللكمة الفضية
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            استكشف عالم الملاكمة الحقيقي مع أفضل الملاكمين في العالم والأنميات الملهمة
          </p>
          <div className="flex gap-4 justify-center pt-6">
            <button className="boxing-gradient px-8 py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-red-500/50 transition transform hover:scale-105">
              استكشف الملاكمين
            </button>
            <button className="border-2 border-red-500 px-8 py-3 rounded-lg font-bold hover:bg-red-500/10 transition">
              شاهد الأنميات
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl -z-10"></div>
    </section>
  )
}
