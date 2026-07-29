import './App.css'
import About from './components/layout/About'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/layout/Hero'
import Navbar from './components/layout/Navbar'
import { Source } from './components/sections/Source'
import { ScrollOverlay } from './components/layout/ScrollOverlay'
import { Goal } from './components/sections/Goal'
import { GoalPlannerSection } from './components/ui/ui'
import { Ingredients } from './components/sections/Ingredients'
import { Subscribe } from './components/sections/Subscribe'
import { Farm } from './components/sections/Farm'
import { LifeStyle } from './components/sections/LifeStyle'


function App() {

  return (
    <div
      style={{ 
        position: "relative",
        minHeight: "100vh",
        color: "var(--color-text)", 
        fontFamily: "var(--font-body)",
        backgroundImage: `
          url(./src/assets/images/join-bg-landscape.png)
        `,
        backgroundSize: "100% 100%, 60px 60px, 60px 60px",
        backgroundAttachment: "fixed",
        backgroundPosition: "center, top left, top left"
      }}
    >

      <Navbar/>
      <ScrollOverlay base={<Hero />} overlay={<Source />} />
      {/* <GoalPlannerSection/> */}
      {/* <Goal/> */}
      <About/>
      <LifeStyle/>
      <Ingredients/>
      <Farm/>
      <Subscribe/>
      <Footer/>
    </div>
  )
}

export default App
