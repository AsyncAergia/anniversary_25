import Hero from './components/Hero'
import Timeline from './components/Timeline'
import Trips from './components/Trips'
import Messages from './components/Messages'

function App() {
  return (
    <main className="w-full bg-bgPrimary text-textMain min-h-screen overflow-x-hidden selection:bg-accentSecondary/30">
      <Hero />
      <Timeline />
      <Trips />
      <Messages />

      {/* Footer */}
      <footer className="py-16 bg-[#1a1410] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5A059' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        ></div>
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#C5A059]/30"></div>
            <span className="text-[#C5A059]/70 text-5xl font-serif">25</span>
            <div className="h-px w-12 bg-[#C5A059]/30"></div>
          </div>
          <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mt-6">Saalgirah Mubarak • 2001 — 2026</p>
        </div>
      </footer>
    </main>
  )
}

export default App
