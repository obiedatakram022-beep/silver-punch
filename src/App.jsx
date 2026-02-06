import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Boxers from './components/Boxers'
import Animes from './components/Animes'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />
      <Hero />
      <Boxers />
      <Animes />
      <Footer />
      
      {/* Google AdSense Script */}
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2768514328244833"
        crossOrigin="anonymous"></script>
    </div>
  )
}

export default App
