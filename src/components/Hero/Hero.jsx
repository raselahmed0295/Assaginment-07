import React from "react";

const Hero = () => {
  return (
    <div className="bg-gray-100">
      <div className="hero-section w-10/12 mx-auto">
        <div className="flex flex-col gap-5 px-20 py-30">
          <h1 className="text-4xl w-4/12 leading-12">
            Bid on Unique Items from Around the World
          </h1>
          <p className="w-4/12">
            Discover rare collectibles, luxury goods, and vintage treasures in
            our curated auctions
          </p>
          <div>
            <button className="btn">Explore Auctions</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
