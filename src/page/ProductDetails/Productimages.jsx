import React from "react";

function Productimages({product}) {
  return (
    <div className="imgs_item">
      <div className="big_img">
        <img id="big_img" src={product.images[0]} />
      </div>
      <div className="small_img">
        {product.images.map((img, index) => (
          <div className="img_div_sm"  key={index}>
            <img
              
              src={img}
              alt={product.title}
              onClick={() => (document.getElementById("big_img").src = img)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Productimages;
