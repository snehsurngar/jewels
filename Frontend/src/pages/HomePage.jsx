import React from 'react';
import SEO from '../components/common/SEO';
import HeroBanner from '../components/home/HeroBanner';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Categories from '../components/home/Categories';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TestimonialSlider from '../components/home/TestimonialSlider';
import InstagramGallery from '../components/home/InstagramGallery';
import CallToAction from '../components/home/CallToAction';

const HomePage = () => {
  return (
    <>
      <SEO title="Luxury Handcrafted Jewellery" />
      <HeroBanner />
      <FeaturedProducts />
      <Categories />
      <WhyChooseUs />
      <TestimonialSlider />
      <InstagramGallery />
      <CallToAction />
    </>
  );
};

export default HomePage;
