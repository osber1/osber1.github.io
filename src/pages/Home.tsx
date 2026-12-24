import Hero from '../components/home/Hero'
import Services from '../components/home/Services'
import About from '../components/home/About'
import Experience from '../components/home/Experience'
import Contact from '../components/home/Contact'
import { BlogCards } from '../components/home/BlogCards'
import { ProjectsSection } from '../components/home/ProjectsSection'
import Faq from '../components/home/Faq'

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Services />
      <Experience />
      <ProjectsSection />
      <BlogCards />
      <Faq />
      <Contact />
    </main>
  )
}
