import Hero from '../components/sections/Hero'
import Ticker from '../components/sections/Ticker'
import Features from '../components/sections/Features'
import ClassesPreview from '../components/sections/ClassesPreview'
import ContactCTA from '../components/sections/ContactCTA'

export default function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <Features />
      <ClassesPreview />
      <ContactCTA />
    </main>
  )
}
