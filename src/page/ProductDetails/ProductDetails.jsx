import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./productdetails.css";
import SlideProduct from "../../components/slideProduct/SlideProduct";
import ProductDetailLoading from "./ProductDetailLoading";
import SlideProductLoading from "../../components/slideProduct/SlideProductLoading";
import Productimages from "./Productimages";
import Productinfo from "./Productinfo";
import PageTransition from "../../components/PageTransition";

function ProductDetails() {
  const { id } = useParams();
  console.log(id);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProduct, setRelatedProduct] = useState([]);
  const [loadingrelatedProduct, setLoadingRelatedProduct] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedProduct(data.products);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoadingRelatedProduct(false));
  }, [product?.category]);

  if (!product) return <p>Product Not Found</p>;

  return (
    <PageTransition key={id} >
      <div>
        {loading ? (
          <ProductDetailLoading />
        ) : (
          <div className="item_details">
            <div className="container">
              <Productimages product={product} />

              <Productinfo product={product} />
            </div>
          </div>
        )}

        {loadingrelatedProduct ? (
          <SlideProductLoading />
        ) : (
          <SlideProduct
            key={product.category}
            data={relatedProduct}
            title={product.category.replace("-", " ")}
          />
        )}
      </div>
    </PageTransition>
  );
}

export default ProductDetails;
