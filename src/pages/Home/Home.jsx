import React from 'react'
import './Home.css'
import Navbar from '../../component/Navbar/Navbar'
import hero_title from '../../assets/hero_title.png'
import hero_banner from '../../assets/hero_banner.jpg'
const Home = () => {
  return (
    <div className='home'>
      <Navbar />
      <div className="hero">
        <img src={hero_banner} alt="" className="hero-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="" className="caption -img" />
          <p>This is the protector of the realm and is afcaurse fantastic movie</p>
        </div>
      </div>
    </div>
  )
}

export default Home
