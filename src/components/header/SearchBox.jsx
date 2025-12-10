import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

function SearchBox() {
  const [searchItem, setSearchItem] = useState("");

  const [suggestion, setSuggestion] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchItem.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchItem.trim())}`);
    }
    setSuggestion([]);
  };

  useEffect(() => {
    const fetchSuggestion = async () => {
      if (!searchItem.trim()) {
        setSuggestion([]);
        return;
      }

      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${searchItem}`
        );
        const data = await res.json();
        setSuggestion(data.products.slice(0, 5) || []);
      } catch (error) {
        console.error("Search Error :", error);
        setSuggestion([]);
      }
    };
    const debonuce = setTimeout(() => {
      fetchSuggestion();
    }, 300);

    return () => clearTimeout(debonuce);
  }, [searchItem]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSuggestion([]);
  }, [location]);

  return (
    <div className="searchbox_Container">
      <form onSubmit={handleSubmit} className="search_box">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="search for Products"
          onChange={(e) => setSearchItem(e.target.value)}
          autoComplete="off"
        ></input>
        <button type="submit">
          <FaSearch />
        </button>
      </form>

      {suggestion.length > 0 && (
        <ul className="suggestion">
          {suggestion.map((item) => (
            <Link to={`/products/${item.id}`}>
              <li key={item.id}>
                <img src={item.images[0]} />
                <span>{item.title}</span>
              </li>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBox;
