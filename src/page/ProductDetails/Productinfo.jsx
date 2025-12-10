import React, { useContext } from "react";
import {
  FaRegHeart,
  FaRegStarHalfStroke,
  FaShare,
  FaStar,
} from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "../../components/context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Productinfo({ product }) {
    const navigate = useNavigate()


  const {cartItems, addToCart, addToFavorites, favorites, removeFromFavorites} = useContext(CartContext)
  const isInCart = cartItems.some(i =>i.id === product.id)

  const handleAddToCart = () =>{
    addToCart(product)

    toast.success(
      <div className='toast_wrapper'>
        <img src={product.images[0]} alt="" className='toast_img' />
        <div className="toast_content">
          <strong>{product.title}</strong>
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
   const isInFav = favorites.some(i =>i.id === product.id);

   const handleaddTofav = () => {
    if(isInFav) {
      removeFromFavorites(product.id)
      toast.error(`${product.title} Remove To Favorites`)



    }
    else{
      addToFavorites(product)
      toast.success(`${product.title} Added To Favorites`)
  
    }
   

   } 


  return (
    <div className="det_item">
      <h1 className="name">{product.title}</h1>
      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStarHalfStroke />
      </div>

      <p className="price">${product.price}</p>
      <h5>
        Availability : <span>{product.availabilityStatus}</span>
      </h5>
      <h5>
        Brand : <span>{product.brand}</span>
      </h5>
      <p className="decs">{product.description}</p>
      <h5 className="stock">
        {" "}
        <span>Hurry Up! Only {product.stock} Products left in Stok</span>
      </h5>
      <button  className={`btn ${isInCart ?'in-cart' : ''}`} onClick={handleAddToCart}>
        {isInCart ? "Item in Cart" : "Add to Cart" }
        <TiShoppingCart />
      </button>
      <div className="icons">
        <span  className={`${isInFav ? "in_fav" : "" }`} onClick={handleaddTofav}>
          <FaRegHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default Productinfo;
