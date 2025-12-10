import React, { useContext } from 'react'
import { FaStar } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaCheck } from "react-icons/fa";
import toast from 'react-hot-toast';

function Product({item}) {


  const navigate = useNavigate()
  const {cartItems, addToCart, addToFavorites, favorites, removeFromFavorites} = useContext(CartContext)
   const isInCart = cartItems.some(i =>i.id === item.id);
  const handleAddToCart = () =>{
    addToCart(item)

    toast.success(
      <div className='toast_wrapper'>
        <img src={item.images[0]} alt="" className='toast_img' />
        <div className="toast_content">
          <strong>{item.title}</strong>
          Added to Cart
          <div>
            <div className="btn" onClick={() => navigate('/Cart')}>View Cart</div>
          </div>
        </div>
      </div>
      ,{duration:3500}

    )

  }
   //favorites
   const isInFav = favorites.some(i =>i.id === item.id);

   const handleaddTofav = () => {
    if(isInFav) {
      removeFromFavorites(item.id)
      toast.error(`${item.title} Remove To Favorites`)



    }
    else{
      addToFavorites(item)
      toast.success(`${item.title} Added To Favorites`)
  
    }
   

   } 



  
   return (
    <div className={`product ${isInCart ?'in-cart' : ''}`}>
         <Link to={`/products/${item.id}`}>

         <span className='status_cart'><FaCheck />In Cart</span>
         <div className="img_product">
            <img src={item.images[0]}/>
        </div>
        <p className='name_product'>{item.title}</p>   
          <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
          </div>
          <p className='price'><span> ${item.price}</span></p>
         
         </Link>
           <div className="icons">
          <span className='btnaddcart' onClick={handleAddToCart}><FaCartArrowDown /></span>
          <span className={`${isInFav ? "in_fav" : "" }`} onClick={handleaddTofav}><FaRegHeart /></span>
          <span><FaShare /></span>
          </div>
          </div>
)

}

export default Product
