import React from 'react';
import SingleCart from '../SingleCart/SingleCart';

const Placement = ({ cart, removeFromCart }) => {
  const totalAmount = cart.reduce((sum, item) => sum + item.currentBidPrice, 0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-31">
      <h2 className="text-xl font-bold mb-4 text-purple-950">❤️ Favorite Items</h2>

      {cart.length === 0 ? (
        <div className="text-gray-500">
          <p>No favorites yet</p>
          <p className="text-sm">Click the heart icon to save your items</p>
        </div>
      ) : (
        <div className="space-y-3">
          {cart.map(item => (
            <SingleCart
              key={item.id}
              singleCart={item}
              onRemove={removeFromCart}
            />
          ))}
        </div>
      )}

      <div className="mt-4 border-t pt-4 text-right font-semibold">
        Total bids Amount: <span className="text-green-600">${totalAmount.toLocaleString()}</span>
      </div>
    </div>
  );
};

export default Placement;
