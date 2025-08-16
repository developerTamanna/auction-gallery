import React from 'react';
import { FaTimes } from 'react-icons/fa';

const SingleCart = ({ singleCart, onRemove }) => {
  const { id, title, currentBidPrice, image, bidsCount } = singleCart;

  return (
    <div className="flex items-center justify-between gap-4 border-b pb-2 border-1 border-gray-500 p-1 rounded-md ">
      <div className="flex items-center gap-3 ">
        <img src={image} alt={title} className="w-15 h-15 object-cover rounded border-1 p-1" />
        <div>
          <h4 className="font-medium text-purple-950">{title}</h4>
         <div className='flex justify-between p-2'>
         <p className="text-sm text-purple-950">${currentBidPrice}</p>
         <p className='text-purple-950'>Bids: {bidsCount}</p>
         </div>
        </div>
      </div>
      <button
        onClick={() => onRemove(id)}
        className="text-gray-400 hover:text-red-500 transition border-1 border-blue-400 rounded-full p-1"
        title="Remove from favorites"
      >
        <FaTimes />
      </button>
    </div>
  );
};

export default SingleCart;
