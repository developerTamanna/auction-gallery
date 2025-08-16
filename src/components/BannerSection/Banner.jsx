import React from 'react';

const Banner = () => {
    return (
      <div className='pb-0'>
        <section
  className="relative bg-cover bg-center min-h-screen flex items-center"
  style={{
    backgroundImage: "url('https://i.ibb.co.com/vxtPcmBH/Banner-min.jpg')",
  }}
>

  <div className="relative z-10 max-w-xl text-white pl-10">
    <h1 className="text-2xl md:text-5xl font-bold mb-4">
      Bid on Unique Items from Around the World
    </h1>
    <p className="mb-6 text-base md:text-lg">
      Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
    </p>
    <button className="bg-white text-black px-6 py-2 rounded shadow hover:bg-gray-200 transition">
      Explore Auctions
    </button>
  </div>
</section>

      </div>
    );
};

export default Banner;