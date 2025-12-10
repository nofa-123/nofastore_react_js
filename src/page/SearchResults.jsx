import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import Product from "../components/slideProduct/Product";
import SlideProductLoading from "../components/slideProduct/SlideProductLoading";
 function SearchResults() {
  const [result, setResults] = useState([]);
  const query = new URLSearchParams(useLocation().search).get("query");
  const [loading, setLoading] = useState(true);
  console.log(result);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`
        );
        const data = await res.json();
        setResults(data.products || []);
      } catch (error) {
        console.error("Search Error :", error);
      } finally {
        setLoading(false);
      }
    };
    if (query) fetchResult();
  }, [query]);
  return (
    <PageTransition key={query}>
      <div className="category_products">
        {loading ? (
          <SlideProductLoading key={query} />
        ) : result.length>0 ? (
            
                <div className="container">
                  <div className="top_slide">
                    <h2 className="Result_for">
                     Result for : {query}
                    </h2>
                    
                  </div>
                  <div className="products">
                    {result.map((item, index) => (
                      <Product item={item} key={index} />
                    ))}
                    {}
                  </div>
                </div>
              
        ): <div className="container"><p>No Result Found</p></div>}
      </div>
    </PageTransition>
  );
}

export default SearchResults;
