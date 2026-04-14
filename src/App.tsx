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
    </main>
  )
}

export default App
