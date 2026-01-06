import React from 'react';
import Hero from '../components/home/Hero';
import ContentRow from '../components/home/ContentRow';
import { CATEGORIES } from '../data/mockData';

const Home = () => {
  return (
    <>
      <Hero />
      <div className="relative -mt-20 lg:-mt-32 z-10">
        {CATEGORIES.map((category) => (
          <ContentRow key={category.id} category={category} />
        ))}
      </div>
    </>
  );
};

export default Home;