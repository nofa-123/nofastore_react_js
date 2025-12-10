import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

import { Autoplay ,Pagination } from 'swiper/modules';
import { Link } from 'react-router-dom';


function HeroSlider() {
  return (
    <>
   <div className="hero">
    <div className="container">
    <Swiper
    loop={true}
    
    autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }} pagination={true} modules={[Pagination, Autoplay]} className="mySwiper">
        <SwiperSlide>
            <div className="content">
                <h4> Introducing the new</h4>
                <h3> Microsoft xbox <br />360 Controller</h3>
                <p> WindowsXp /10/7/8/Tv ps3 Box</p>
                <Link className='btn' to="/">Shop Now</Link>     
            </div>
            <img src='../src/img/banner_Hero1.jpg' />

        </SwiperSlide>
        <SwiperSlide>
            <div className="content">
                <h4> Introducing the new</h4>
                <h3> Microsoft xbox <br />360 Controller</h3>
                <p> Windows Xp /10/7/8/Tv ps3 Box</p>
                <Link className='btn' to="/">Shop Now</Link>     
            </div>
            <img src='../src/img/banner_Hero2.jpg' />

        </SwiperSlide>
        <SwiperSlide>
            <div className="content">
                <h4> Introducing the new</h4>
                <h3> Microsoft xbox  <br />360 Controller</h3>
                <p> WindowsXp /10/7/8/Tv ps3 Box</p>
                <Link className='btn' to="/">Shop Now</Link>     
            </div>
            <img src='../src/img/banner_Hero3.jpg' />

        </SwiperSlide>

      </Swiper>

    </div>
   </div>
      
      </>
      
   )
}

export default HeroSlider
