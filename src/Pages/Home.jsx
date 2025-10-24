import React from 'react'
import Header from '../Component/Header/Header'
import Navbar from '../Component/Navbar/Navbar'
import { backgroundData } from '../Data'
import Searchbar from '../Component/Searchbar/Searchbar'
import Popular from '../Component/Popular/Popular'
import Hotappettizer from '../Component/Hotappettizer/Hotappettizer'
import Salad from '../Component/Salad/Salad'
import Chicken from '../Component/Chicken/Chicken'
import Mutton from '../Component/Mutton/Mutton'
import Grill from '../Component/Grill/Grill'
import Platter from '../Component/Mixplatter/Mixplatter'
import Seafood from '../Component/Seafood/Seafood'
import Desserts from '../Component/Desserts/Desserts'
import Breads from '../Component/Breads/Breads'
import Mocktails from '../Component/Mocktails/Mocktails'
import Addons from '../Component/Addons/Addons'
import Footer from '../Component/Footer/Footer'

const Home = () => {
  const {img} = backgroundData
  return (
    <div>
      <Header />
      <Navbar />
      <Searchbar />
      <Popular />
      <Hotappettizer />
      <Salad />
      <Chicken />
      <Mutton />
      <Grill />
      <Platter />
      <Seafood />
      <Desserts />
      <Breads />
      <Mocktails />
      <Addons />
      <Footer />
      <div
        className="bg-img"
        style={{ backgroundImage: `url(${img})` }}
      ></div>
    </div>
  )
}

export default Home