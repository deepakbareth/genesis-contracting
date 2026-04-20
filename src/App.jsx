import { useState } from 'react'
import genesis from './assets/genesisLogo.png'

import './App.css'
import Navbar from './Components/Navbar/Navbar'
import ModernSlider from './Components/Banner/ModernSlider'

import ServicesSlider from './Components/TurnkeySolutions/ServicesSlider'
import InfrastructureSection from './Components/InfrastructureSection/InfrastructureSection'
import OneStopShop from './Components/OneStopShop/OneStopShop'
import GenesisServices from './Components/GenesisServices/GenesisServices'
import TestimonialsSection from './Components/TestimonialsSection/TestimonialsSection'
import StatsAndProjects from './Components/StatsAndProjects/StatsAndProjects'
import LeadershipSection from './Components/LeadershipSection/LeadershipSection'
import SupportCenter from './Components/SupportCenter/SupportCenter'
import Footer from './Components/Footer/Footer'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ModernSlider />
    <div className='px-[20px] '>
      <Navbar />
     
      {/* <TurnkeySolutions /> */}
      <ServicesSlider />
      <InfrastructureSection />
      <OneStopShop />
      <GenesisServices />
      <TestimonialsSection />
      <StatsAndProjects />
      <LeadershipSection />
      <SupportCenter />
      </div>
      <Footer />

    </>
  )
}

export default App
