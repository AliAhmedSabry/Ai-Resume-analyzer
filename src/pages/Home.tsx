import React from 'react';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import FloatingLetters from '../components/FloatingLetters';

const Home: React.FC = () => {
  return (
    <div className="relative">
      <FloatingLetters />
      <Hero />
      <WhyChooseUs />
    </div>
  );
};

export default Home;
