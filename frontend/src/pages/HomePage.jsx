import React from 'react';
import Hero from '../components/Hero';
import Deals from '../components/Deals';
import HomeCategoryBlock from '../components/HomeCategoryBlock';
import InquiryForm from '../components/InquiryForm';
import Recommended from '../components/Recommended';
import ExtraServices from '../components/ExtraServices';
import Region from '../components/Region';
import Subscribe from '../components/Subscribe';

const HomePage = () => {
  return (
    // FIX: 'max-w-screen-xl' ki jaga 'max-w-6xl' kar dia (Zayada space k liye)
    <div className="font-sans pb-10 container mx-auto px-4 max-w-6xl">
      
      <Hero />
      <Deals />
      <HomeCategoryBlock />
      <InquiryForm />
      <Recommended />
      <ExtraServices />
      <Region />
      <Subscribe />
      
    </div>
  );
};

export default HomePage;