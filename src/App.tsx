import Nav from './components/Nav'
import Hero from './components/Hero'
import Features from './components/Features'
import Demo from './components/Demo'
import WaitlistCTA from './components/WaitlistCTA'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Demo />
        <WaitlistCTA />
      </main>
    </>
  )
}
