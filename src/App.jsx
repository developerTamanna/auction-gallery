import { useState } from 'react';
import './App.css';
import Banner from './components/BannerSection/Banner';
import BitItems from './components/BitItems/BitItems';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import Placement from './components/Placement/Placement';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [cart, setCart] = useState([]);
  const [disabledItems, setDisabledItems] = useState([]);

  const addToCart = (placement) => {
    if (!disabledItems.includes(placement.id)) {
      setCart([...cart, placement]);
      setDisabledItems([...disabledItems, placement.id]);

      toast.success("💖 Item Added To Favorites!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);

    const updatedDisabled = disabledItems.filter(itemId => itemId !== id);
    setDisabledItems(updatedDisabled);

    toast.warn("⚠️ Item Removed From Favorites!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  return (
    <>
      <Navbar />
      <Banner />
      <div className='grid grid-cols-[2fr_1fr] gap-4 bg-gray-200 p-10 '>
        
        <BitItems
          addToCart={addToCart}
          disabledItems={disabledItems}
        />
        <Placement
          cart={cart}
          removeFromCart={removeFromCart}
        />
      </div>
      <Footer />
      <ToastContainer />
    </>
  );
}

export default App;
