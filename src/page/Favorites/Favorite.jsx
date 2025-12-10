import React, { useContext } from 'react'
import { CartContext } from '../../components/context/CartContext'
import PageTransition from '../../components/PageTransition'
import Product from '../../components/slideProduct/Product'


function Favorite() {
    const {favorites} = useContext(CartContext)

  return (
   <PageTransition>
   <div className='category_products favoritesPage'>
    <div className="container">
        <div className="top_slide">
            <h2>
                Your Favorite
            </h2>

        </div>
        {favorites.length === 0 ?(
            <p>No Favorites Products Yet</p>
        ):(
            <div className="products">
                {favorites.map(item =>(
                <Product item={item} key={item.id} />
            ))}
            </div>
        )}
    </div>
   </div>


   </PageTransition>
  )
}

export default Favorite
