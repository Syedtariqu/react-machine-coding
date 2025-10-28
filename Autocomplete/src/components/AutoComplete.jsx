import React, { useEffect, useState } from "react";
import "./index.css";

function AutoComplete() {
  const [inputVal, setInputVal] = useState("");
  const [products, setProducts] = useState([]);

  const handleOnChange = (e) => {
    setInputVal(e.target.value);
    };

const getHighLight = (text) => {
  const regex = new RegExp(`(${inputVal})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) =>
    part.toLowerCase() === inputVal.toLowerCase() ? (
      <span
        key={index}
        style={{ backgroundColor: "yellow", fontWeight: "bold" }}
      >
        {part}
      </span>
    ) : (
      part
    )
  );
};


  const fetchData = async () => {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${inputVal}`
    );
    const data = await response.json();
    setProducts(data.products);
    };
    const setTheProduct = (title) => {
        setInputVal(title);
    }

  useEffect(() => {
    if (inputVal.trim() !== "") {
      const timer = setTimeout(() => {
        fetchData();
      }, 400); // debounce-like delay
      return () => clearTimeout(timer);
    } else {
      setProducts([]);
    }
  }, [inputVal]);

  return (
    <div className="container">
      <h1 className="heading">🔍 Product Autocomplete</h1>

      <div className="search-container">
        <input
          type="text"
          value={inputVal}
          onChange={handleOnChange}
          name="inputVal"
          placeholder="Type to search products..."
          autoComplete="off"
        />

        {products.length > 0 && (
          <div className="product-container">
            {products.map((item) => (
              <div
                key={item.id}
                className="product"
                onClick={() => setTheProduct(item.title)}
              >
                <img src={item.thumbnail} alt={item.title} />
                <div className="product-info">
                  <p className="product-title">{getHighLight(item.title)}</p>
                  <p className="product-price">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AutoComplete;
