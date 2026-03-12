import React from 'react'
import Intro from '../components/Intro'
import Bride_Groom from '../components/Bride_Groom'
import SiteBackground from '../components/SiteBackground'
import Gallery from '../components/Gallery'
import Event_Details from '../components/Event_Details'
import Location from '../components/Location'
import FoodMenu from '../components/FoodMenu'
import CountDown from '../components/CountDown'
import Cousins from '../components/Cousins'

const Home = () => {
  return (
    <div className="Home">
      <div className='Home-page'>
      <SiteBackground/>
        <Intro/>
        <Bride_Groom/>
        <Cousins/>
        <Gallery/>
        <Event_Details/>
        <Location/>
        <FoodMenu/>
        <CountDown/>
    </div>
    </div>
  )
}

export default Home