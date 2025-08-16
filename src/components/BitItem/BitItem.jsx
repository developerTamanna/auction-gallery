import React from 'react';
import { FaRegHeart, FaHeart } from "react-icons/fa";

const BitItem = ({ bitItem, addToCart, disabledItems }) => {
  const { id, title, currentBidPrice, image, timeLeft } = bitItem;
  const isDisabled = disabledItems.includes(id);

  return (
    <tr>
      <td className="flex items-center gap-4 py-4">
        <img src={image} alt={title} className="w-12 h-12 rounded object-cover" />
        <span className='text-purple-950'>{title}</span>
      </td>
      <td className='text-purple-950'>${currentBidPrice}</td>
      <td className='text-purple-950'>{timeLeft}</td>
      <td>
      <button
  onClick={() => addToCart(bitItem)}
  disabled={isDisabled}
  className={`text-xl transition duration-200 ease-in-out 
    ${isDisabled ? 'text-red-500 cursor-not-allowed' : 'text-gray-500 cursor-pointer hover:text-red-500'}
  `}
  title={isDisabled ? 'Already added to favorites' : 'Add to favorites'}
>
  {isDisabled ? <FaHeart /> : <FaRegHeart />}
</button>

      </td>
    </tr>
  );
};

export default BitItem;
