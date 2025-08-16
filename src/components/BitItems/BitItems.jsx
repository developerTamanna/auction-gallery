import React, { useEffect, useState } from 'react';
import BitItem from '../BitItem/BitItem';

const BitItems = ({addToCart,disabledItems}) => {
  const [bitItems, setBitItems] = useState([]);

  useEffect(() => {
    fetch('fakeData.json')
      .then(res => res.json())
      .then(data => setBitItems(data));
  }, []);

  return (
    <div className=' '>
      <h1 className='text-2xl pb-2 text-purple-950 mt-10'>Active Auctions</h1>
      <p>Discover and bid on extraordinary items</p>
      <div className="max-w-5xl mx-auto mt-6 bg-white p- rounded-xl shadow-lg">
      <table className="table w-full">
        <thead>
          <tr className="text-left text-gray-500">
            <th>Items</th>
            <th>Current Bid</th>
            <th>Time Left</th>
            <th>Bid Now</th>
          </tr>
        </thead>
        <tbody>
          {
            bitItems.map(bitItem => (
              <BitItem key={bitItem.id} bitItem={bitItem}
              addToCart ={addToCart}
              disabledItems={disabledItems}
              />
            ))
          }
        </tbody>
      </table>
      </div>
    </div>
  );
};

export default BitItems;
