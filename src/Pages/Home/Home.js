import React from 'react'
import TopHeader from './TopHeader/TopHeader';
import BottomHeader from './BottomHeader/BottomHeader';
import Logo from './Logo/Logo';
import Navbar from '../../Navbar';
import Silder from './Silder/Silder';
import Slider2 from './Silder2/Slider2';
import Small from './SmallContainer/Small';
import Discount from './Discounts/Discount';
import Cards from './Cards/Cards';
import Weekend from './Weekend/Weekend';
import Blog from './Blog/Blog';
import Footer from './Footer/Footer';
function Home() {
  return (
    <div>
      <TopHeader></TopHeader>
      <BottomHeader></BottomHeader>
      <Logo></Logo>
      <Navbar></Navbar>
      <Silder></Silder>
      <Slider2></Slider2>
      <Small></Small>
      <Discount></Discount>
      <Cards></Cards>
      <Weekend></Weekend>
      <Blog></Blog>
      <Footer></Footer>
    </div>
  )
}

export default Home
