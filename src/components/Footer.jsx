export default function Footer() {
  return (
    <footer className="glass-effect border-t border-red-500/20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* عن الموقع */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">عن الموقع</h3>
            <p className="text-gray-400 text-sm">
              The Silver Punch موقع شامل عن الملاكمة والملاكمين العالميين وأفضل أنميات الملاكمة.
            </p>
          </div>

          {/* الروابط السريعة */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">الروابط السريعة</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#boxers" className="text-gray-400 hover:text-red-400 transition">الملاكمون</a></li>
              <li><a href="#animes" className="text-gray-400 hover:text-red-400 transition">الأنميات</a></li>
              <li><a href="#" className="text-gray-400 hover:text-red-400 transition">اتصل بنا</a></li>
            </ul>
          </div>

          {/* المعلومات */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">المعلومات</h3>
            <p className="text-gray-400 text-sm mb-2">
              <strong>الإعلانات:</strong> يحتوي هذا الموقع على إعلانات Google AdSense
            </p>
            <p className="text-gray-400 text-sm">
              <strong>الهدف:</strong> نشر ثقافة الملاكمة والأنمي
            </p>
          </div>
        </div>

        {/* الفاصل */}
        <div className="border-t border-red-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 The Silver Punch - جميع الحقوق محفوظة
            </p>
            <p className="text-gray-500 text-xs mt-4 md:mt-0">
              تم الإنشاء بـ ❤️ لعشاق الملاكمة والأنمي
            </p>
          </div>
        </div>

        {/* إعلان AdSense */}
        <div className="mt-8">
          <ins className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-2768514328244833"
            data-ad-slot="4567890123"
            data-ad-format="auto"
            data-full-width-responsive="true"></ins>
        </div>
      </div>
    </footer>
  )
}
