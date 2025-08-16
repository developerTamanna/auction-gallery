import React from 'react';

const Footer = () => {
    return (
        <div className=''>
            <footer className="bg-white text-center py-8 shadow-inner">
      <h2 className="text-2xl font-semibold">
        <span className="text-blue-600">Auction</span>
        <span className="text-yellow-500">Gallery</span>
      </h2>
      <p className="text-sm text-gray-600 mt-1">Bid. Win. Own.</p>
      <div className="flex justify-center space-x-6 mt-4 text-sm text-gray-700">
        <a href="#">Home</a>
        <a href="#">Auctions</a>
        <a href="#">Categories</a>
        <a href="#">How it works</a>
      </div>
      <p className="text-xs text-gray-500 mt-4">
        © 2025 AuctionHub. All rights reserved.
      </p>
    </footer>
        </div>
    );
};

export default Footer;